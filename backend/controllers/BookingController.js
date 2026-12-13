import mongoose from "mongoose";
import Event from "../models/Event.js";
import Booking from "../models/Booking.js";

const createBooking = async (req, res) => {
  try {
    const { eventId, tickets } = req.body;

    if (!eventId || !mongoose.isValidObjectId(eventId)) {
      return res.status(400).json({
        message: 'Valid event ID is required'
      });
    }

    if (!Number.isInteger(tickets) || tickets < 1) {
      return res.status(400).json({
        message: 'Tickets must be atleast 1'
      });
    }

    const event = await Event.findByIdAndUpdate({
      _id: eventId,
      status: 'upcoming',
      date: { $gt: new Date() },
      availableTickets: { $gte: tickets }
    },
    {
      $inc: { availableTickets: -tickets }
    },
    { new: true });

    if (!event) {
      return res.status(400).json({
        message: 'Event unavailable or insufficient tickets'
      });
    }

    const totalAmount = tickets * event.price;

    const booking = await Booking.create({
      user: req.user.id,
      event: event._id,
      tickets,
      totalAmount,
      bookingStatus: 'pending',
      paymentStautus: 'unpaid'
    })

    res.status(201).json({
      booking,
      message: 'Booking created succesfully'
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
}

const getMyBooking = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
    .populate('event', 'title category location date time price image')
    .sort({ createdAt: -1 });

    if (!bookings) {
      return res.status(404).json({
        message: 'No bookings found'
      })
    }

    res.status(201).json({
      count: bookings.length,
      bookings
    })
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}

const getBookingById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid booking ID'
      })
    }

    const booking = await Booking.findOne(req.params.id)
    .populate('event', 'title category location date time price image')

    if (!booking) {
      return res.status(404).json({
        message: 'Booking not found'
      })
    }

    res.stauts(200).json(booking);
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}

const cancelBooking = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid booking ID'
      })
    }

    const booking = await Booking.findOne({
      user: req.user.id,
      _id: req.params.id
    });

    if (!booking) {
      return res.status(404).json({
        message: 'Booking not found'
      });
    }

    if (booking.bookingStatus === 'cancelled') {
      return res.status(400).json({
        message: 'Booking is already cancelled'
      })
    }

    await Event.findByIdAndUpdate(booking.event, {
      $inc: { availableTickets: booking.tickets }
    })

    booking.bookingStatus = 'cancelled';

    await booking.save();

    res.status(200).json({
      message: 'Booking cancelled succesfully',
      booking
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}


export {
  createBooking,
  getMyBooking,
  getBookingById,
  cancelBooking
}
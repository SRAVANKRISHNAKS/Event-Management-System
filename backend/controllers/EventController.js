import Event from "../models/Event.js";

const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      location,
      date,
      time,
      price,
      totalTickets,
      availableTickets,
      image
    } = req.body;

    const event = await Event.create({
      organizer: req.user.id,
      title,
      description,
      category,
      location,
      date,
      time,
      price,
      totalTickets,
      availableTickets: totalTickets,
      image
    });

    res.status(201).json({
      message: 'Event created succesfully',
      event
    });
  } catch (error) {
    console.log(error.message);
  }
}

const getEvents = async (req, res) => {
  try {
    const events = await Event.find()
    .populate('organizer', 'name email')
    .sort({ createdAt: -1 });

    if (!events) {
      return res.status(400).json({
        message: 'No events found'
      });
    }

    res.status(201).json({
      count: events.length,
      events
    });
  } catch (error) {
    console.log(error.message);
  }
}

const getEventById = async (req, res) => {
  try {
    const event = await Event.findOne(req.params.id)
    .populate('organizer', 'name email');

    if (!event) {
      return res.status(400).json({
        message: 'Event not found'
      });
    }

    res.status(201).json(event);
  } catch (error) {
    console.log(error.message);
  }
}

const updateEvent = async (req, res) => {
  try {
    const event = await Event.findOne(req.params.id);

    if (!event) {
      return res.status(400).json({
        message: 'Event not found'
      });
    }

    if (
      req.user.role !== 'admin' &&
      event.organizer.toString() !== req.user.id
    ) {
      return res.status(403).json({
        message: 'You are not authorized'
      });
    }

    const allowedFields = [
      title,
      description,
      category,
      location,
      date,
      time,
      price,
      totalTickets,
      image,
      status
    ] = req.body;

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        event[field] = req.body[field];
      }
    });

    await event.save();

    res.status(200).json({
      message: 'Event updated succesfully',
      event
    });

  } catch (error) {
    console.log(error.message);
  }
}

const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findOne(req.params.id);

    if (!event) {
      return res.status(404).json({
        message: 'Event not found'
      });
    }

    if (
      req.user.role !== 'admin' &&
      event.organizer.toString() !== req.user.id
    ) {
      return res.status(403).json({
        message: 'You are not authorized to delete this event'
      });
    }

    await event.deleteOne();

    res.status(200).json({
      message: 'Event deleted succesfully'
    });
  } catch (error) {
    console.log(error.message);
  }
}

export {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent
};
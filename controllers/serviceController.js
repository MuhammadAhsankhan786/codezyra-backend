import Service from "../models/Service.js";

// GET all services
export const getServices = async (req, res) => {
  const services = await Service.find();
  res.json(services);
};

// ADD service (Admin only)
export const addService = async (req, res) => {
  const { title, description, icon } = req.body;
  const service = await Service.create({ title, description, icon });
  res.status(201).json(service);
};

// UPDATE service (Admin only)
export const updateService = async (req, res) => {
  const { id } = req.params;
  const { title, description, icon } = req.body;

  const service = await Service.findById(id);
  if (!service) {
    return res.status(404).json({ message: "Service not found" });
  }

  service.title = title || service.title;
  service.description = description || service.description;
  service.icon = icon || service.icon;

  const updatedService = await service.save();
  res.json(updatedService);
};

// DELETE service (Admin only)
export const deleteService = async (req, res) => {
  await Service.findByIdAndDelete(req.params.id);
  res.json({ message: "Service deleted" });
};

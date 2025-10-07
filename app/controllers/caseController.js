const Case = require('../models/case');

exports.createCase = async (req, res, next) => {
  try {
    const newCase = new Case(req.body);
    await newCase.save();
    res.status(201).json(newCase);
  } catch (error) {
    next(error);
  }
};

exports.updateCase = async (req, res, next) => {
  try {
    const updated = await Case.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

exports.getCasesByCustomer = async (req, res, next) => {
  try {
    const cases = await Case.find({ customer_id: req.params.customerId });
    res.json(cases);
  } catch (error) {
    next(error);
  }
};
exports.getCaseById = async (req, res, next) => {
  try {
    const caseId = req.params.id;
    const caseData = await Case.findById(caseId);
    if (!caseData) return res.status(404).json({ message: 'Case not found' });
    res.json(caseData);
  } catch (error) {
    next(error);
  }
};
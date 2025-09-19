const asyncHandler = require("express-async-handler");
const {
  getAllStudents,
  addNewStudent,
  getStudentDetail,
  setStudentStatus,
  updateStudent,
} = require("./students-service");

const handleGetAllStudents = asyncHandler(async (req, res) => {
  const payload = req.body;

  const students = await getAllStudents({ ...payload });

  res.json({ students });
});

const handleAddStudent = asyncHandler(async (req, res) => {
  const { id: authorId } = req.user;
  const payload = req.body;
  const message = await addNewStudent({ ...payload, authorId });
  res.json(message);
});

const handleUpdateStudent = asyncHandler(async (req, res) => {
  const { id: userId } = req.params;
  const payload = req.body;
  const message = await updateStudent({ ...payload, userId });
  res.json(message);
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const notice = await getStudentDetail(id);
  res.json(notice);
});

const handleStudentStatus = asyncHandler(async (req, res) => {
  const {  id: userId } = req.params;
  const payload = req.body

  //const notice = await setStudentStatus({ id, reviewerId, status });
  const notice = await setStudentStatus({ ...payload, userId });
  res.json(notice);
});

module.exports = {
  handleGetAllStudents,
  handleGetStudentDetail,
  handleAddStudent,
  handleStudentStatus,
  handleUpdateStudent,
};

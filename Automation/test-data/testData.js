const today = new Date();
const yyyyMmDd = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};
const plusDays = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return yyyyMmDd(d);
};
module.exports = {
  validContact: {
    name: 'QA Tester',
    email: 'qa.test@example.com',
    phone: '01234567890',
    subject: 'SQA automated test enquiry',
    message: 'This is a controlled test message from the SQA coursework automation suite.'
  },
  dates: {
    futureCheckIn: plusDays(14),
    futureCheckOut: plusDays(16),
    nextDay: plusDays(15),
    pastCheckIn: '2020-01-01',
    pastCheckOut: '2020-01-02'
  },
  invalid: {
    email: 'qa.invalid-email',
    emailWithoutDomain: 'user@',
    phone: 'abcdef',
    username: 'invalid_user',
    password: 'wrong_password'
  }
};

const jwt = require('jsonwebtoken');

exports.handler = async (event) => {
  const token = event.headers.authorization;

  if (!token) {
    return { statusCode: 401, body: "Unauthorized" };
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Profile loaded",
        user: decoded
      })
    };
  } catch {
    return { statusCode: 401, body: "Invalid token" };
  }
};
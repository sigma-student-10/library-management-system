const sendOtp = async (email, otp, time = "15 minutes") => {
  try {
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        service_id: process.env.EMAILJS_SERVICE_ID,
        template_id: process.env.EMAILJS_TEMPLATE_ID,
        user_id: process.env.EMAILJS_PUBLIC_KEY,
        accessToken: process.env.EMAILJS_PRIVATE_KEY, // ব্যাকএন্ড থেকে কল করলে প্রয়োজন হতে পারে
        template_params: {
          email: email,
          OTP: otp,
          time: time,
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`EmailJS API Error: ${errorText}`);
    }

    console.log("OTP Email Sent Successfully to:", email);
  } catch (error) {
    console.error("Error sending OTP email:", error.message);
    throw error;
  }
};

export default sendOtp;
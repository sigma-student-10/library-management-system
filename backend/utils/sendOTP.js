import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const sendOtp = async (email, otp) => {
    try {
        const { data, error } = await resend.emails.send({
            from: "onboarding@resend.dev",
            to: email,
            subject: "Your OTP Code",
            html: `
                <div style="font-family: Arial, sans-serif; text-align: center;">
                    <h2>Library Management System</h2>
                    <p>Your OTP verification code is:</p>
                    <h1 style="letter-spacing: 5px;">${otp}</h1>
                    <p>This code is for account verification.</p>
                </div>
            `
        });

        if (error) {
            console.error("Resend API Error:", error);
            throw new Error(error.message || "Failed to send OTP email");
        }

        console.log("OTP Email sent successfully:", data?.id);

        return {
            success: true,
            message: "OTP email sent successfully"
        };

    } catch (err) {
        console.error("Error sending OTP email:", err.message);

        return {
            success: false,
            message: err.message || "Failed to send OTP email"
        };
    }
};

export default sendOtp;


// import { Resend } from "resend";

// const resend = new Resend(process.env.RESEND_API_KEY);

// const sendOtp = async (email, otp) => {
//     await resend.emails.send({
//         from: "onboarding@resend.dev",
//         to: email,
//         subject: "Your OTP Code",
//         html: `<h2>Your OTP is ${otp}</h2>`
//     });
// };

// export default sendOtp;
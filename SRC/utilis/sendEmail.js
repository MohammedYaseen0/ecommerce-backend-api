import nodemailer from 'nodemailer';



const sendEmail=async (to,text,html)=>{

    const transporter = nodemailer.createTransport({
        service:"gmail",
        auth: {
          user: process.env.nodeMailerEmail,
          pass: process.env.nodeMailerPassword,
        },
      });

      const info = await transporter.sendMail({
        from: `"t-shop 10 ${process.env.nodeMailerEmail}`, // sender address
        to, // list of receivers
        subject: "Hello ✔", // Subject line
        text, // plain text body
        html, // html body
      });
    



}


export default sendEmail










  
  
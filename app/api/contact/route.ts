import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, phone, message } = await req.json();

    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "imsilviu10@gmail.com",
      subject: `Cerere nouă de ofertă - ${name}`,
      html: `
        <h2>Cerere nouă de pe site</h2>

        <p><strong>Nume:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Telefon:</strong> ${phone}</p>

        <p><strong>Mesaj:</strong></p>
        <p>${message}</p>
      `,
    });

    if (error) {
      return NextResponse.json(error, { status: 400 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Eroare la trimiterea emailului." },
      { status: 500 }
    );
  }
}
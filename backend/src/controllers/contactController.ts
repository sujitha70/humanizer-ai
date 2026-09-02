import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please provide a valid email address.'),
  message: z.string().min(10, 'Message must be at least 10 characters.')
});

export async function handleContact(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parseResult = contactSchema.safeParse(req.body);
    if (!parseResult.success) {
      res.status(400).json({
        success: false,
        message: parseResult.error.errors[0]?.message || 'Invalid form data.'
      });
      return;
    }

    const { name, email, message } = parseResult.data;
    console.log(`[Contact Form Received] From: ${name} (${email}) | Length: ${message.length}`);

    res.json({
      success: true,
      message: 'Thank you for reaching out! Our team has received your message and will respond shortly.'
    });
  } catch (error) {
    next(error);
  }
}

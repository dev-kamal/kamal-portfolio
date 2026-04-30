import { NextResponse } from "next/server";

import {
  contactSubmissionSchema,
  sanitizeContactSubmission,
} from "@/lib/contact";
import { sendContactEmail } from "@/lib/email";
import type { ContactApiResponse } from "@/types/contact";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = contactSubmissionSchema.safeParse(payload);

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      const body: ContactApiResponse = {
        errors: {
          email: fieldErrors.email?.[0],
          message: fieldErrors.message?.[0],
          name: fieldErrors.name?.[0],
        },
        message: "Please fix the highlighted fields and try again.",
        success: false,
      };

      return NextResponse.json(body, { status: 400 });
    }

    const sanitized = sanitizeContactSubmission(parsed.data);

    // Send email
    await sendContactEmail(sanitized);

    const body: ContactApiResponse = {
      message: "Thanks for reaching out. Your message has been received.",
      success: true,
    };

    return NextResponse.json(body);
  } catch {
    const body: ContactApiResponse = {
      message: "Unable to process the request right now.",
      success: false,
    };

    return NextResponse.json(body, { status: 500 });
  }
}

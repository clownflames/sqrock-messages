import { NextRequest, NextResponse } from "next/server"
import { db } from "@/db"
import { whatsappMessagesTable } from "@/db/schema"

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()

        console.log(
            JSON.stringify(body, null, 2)
        )

        const value =
            body?.entry?.[0]?.changes?.[0]?.value

        const messages = value?.messages

        if (messages && messages.length > 0) {
            for (const msg of messages) {

                const data = {
                    waMessageId: msg.id,
                    from: msg.from,
                    to: value?.metadata?.display_phone_number,
                    message:
                        msg?.text?.body || "",
                    type: msg.type,
                    raw: JSON.stringify(msg),
                }

                await db
                    .insert(whatsappMessagesTable)
                    .values(data)

                console.log(
                    "Message Saved"
                )
            }
        }

        return NextResponse.json({
            success: true,
        })

    } catch (error) {
        console.log(error)

        return NextResponse.json(
            {
                success: false,
            },
            {
                status: 500,
            }
        )
    }
}



export async function GET(req: NextRequest) {
    const searchParams =
        req.nextUrl.searchParams

    const mode =
        searchParams.get("hub.mode")

    const token =
        searchParams.get("hub.verify_token")

    const challenge =
        searchParams.get("hub.challenge")

    if (
        mode === "subscribe" &&
        token === process.env
            .WHATSAPP_VERIFY_TOKEN
    ) {
        return new Response(challenge, {
            status: 200,
        })
    }

    return new Response(
        "Verification failed",
        {
            status: 403,
        }
    )
}
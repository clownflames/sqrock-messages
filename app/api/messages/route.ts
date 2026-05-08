import { NextResponse } from 'next/server'
import { WhatsAppClient } from '@kapso/whatsapp-cloud-api'

export async function GET() {
    try {
        const client = new WhatsAppClient({
            accessToken: process.env.WHATSAPP_TOKEN!,
            baseUrl: "https://api.kapso.ai/meta/whatsapp",
            kapsoApiKey: process.env.KAPSO_API_KEY!,
        })

        const history = await client.messages.query({
            phoneNumberId:
                process.env.WHATSAPP_PHONE_NUMBER_ID!,
            limit: 20,
        })

        return NextResponse.json(history)
    } catch (error) {
        console.log(error)

        return NextResponse.json(
            { error: 'Failed to fetch messages' },
            { status: 500 }
        )
    }
}
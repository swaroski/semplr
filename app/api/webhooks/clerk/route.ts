/*
import { Webhook } from 'svix'
import { headers } from 'next/headers'  // Make sure to import the headers from next/headers
import AWS from 'aws-sdk'

const ses = new AWS.SES({
  region: 'us-east-1',  // Choose your SES region
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
})

const sendWelcomeEmail = (userEmail: string, userName: string) => {
  const params = {
    Destination: {
      ToAddresses: [userEmail], // User's email
    },
    Message: {
      Body: {
        Text: {
          Data: `Hello ${userName},\n\nThank you for verifying your email. Welcome to our platform! We're excited to have you on board.\n\nBest regards,\nThe Team`,
          Charset: 'UTF-8',
        },
      },
      Subject: {
        Data: 'Welcome to Our Platform!',
        Charset: 'UTF-8',
      },
    },
    Source: process.env.AWS_SOURCE_EMAIL || 'support@focusai.net' || 'bhise.suyog@gmail.com', // Ensure Source is always a string
  }

  // Send email via AWS SES
  ses.sendEmail(params, (err, data) => {
    if (err) {
      console.log('Error sending email:', err)
    } else {
      console.log('Email sent:', data)
    }
  })
}

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET

  if (!WEBHOOK_SECRET) {
    throw new Error('Please add CLERK_WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local')
  }

  // Await headers for signature verification
  const headerPayload = await headers()  // Await headers()
  const svix_id = headerPayload.get('svix-id')
  const svix_timestamp = headerPayload.get('svix-timestamp')
  const svix_signature = headerPayload.get('svix-signature')

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Error occurred -- no svix headers', {
      status: 400,
    })
  }

  // Get the body (payload) of the request
  const payload = await req.json()
  const body = JSON.stringify(payload)

  // Create a new Svix instance with your secret
  const webhook = new Webhook(WEBHOOK_SECRET)

  let evt

  // Verify the webhook signature
  try {
    evt = webhook.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    })
  } catch (err) {
    console.error('Error verifying webhook:', err)
    return new Response('Error occurred', {
      status: 400,
    })
  }

  const eventType = evt.type

  if (eventType === 'user.created') {
    const { id, email_addresses, first_name, last_name } = evt.data

    if (!id || !email_addresses) {
      return new Response('Error occurred -- missing data', {
        status: 400,
      })
    }

    const userEmail = email_addresses[0].email_address
    const userName = first_name || last_name || 'User'

    // Send welcome email using AWS SES
    sendWelcomeEmail(userEmail, userName)

    return new Response('Welcome email sent', { status: 200 })
  }

  return new Response('Event ignored', { status: 200 })
}

*/



//app/api/webhook/clerk/route.ts 
import { Webhook } from 'svix'  // Import the Webhook from svix
import { headers } from 'next/headers'  // Make sure to import the headers from next/headers
import AWS from 'aws-sdk'

const ses = new AWS.SES({
  region: 'us-east-1',  // Choose your SES region
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
})

const sendWelcomeEmail = (userEmail: string, userName: string) => {
  const params = {
    Destination: {
      ToAddresses: [userEmail], // User's email
    },
    Message: {
      Body: {
        Text: {
          Data: `Hello ${userName},\n\nThank you for verifying your email. Welcome to our platform! We're excited to have you on board.\n\nBest regards,\nThe Team`,
          Charset: 'UTF-8',
        },
      },
      Subject: {
        Data: 'Welcome to Our Platform!',
        Charset: 'UTF-8',
      },
    },
    Source: process.env.AWS_SOURCE_EMAIL || 'support@focusai.net' || 'bhise.suyog@gmail.com', // Ensure Source is always a string
  }

  // Send email via AWS SES
  ses.sendEmail(params, (err, data) => {
    if (err) {
      console.log('Error sending email:', err)
    } else {
      console.log('Email sent:', data)
    }
  })
}

const sendGoodbyeEmail = (userEmail: string, userName: string) => {
  const params = {
    Destination: {
      ToAddresses: [userEmail], // User's email
    },
    Message: {
      Body: {
        Text: {
          Data: `Hello ${userName},\n\nWe are sorry to see you go. If there's anything we can do to improve, please let us know. We wish you all the best!\n\nBest regards,\nThe Team`,
          Charset: 'UTF-8',
        },
      },
      Subject: {
        Data: 'Goodbye from Our Platform',
        Charset: 'UTF-8',
      },
    },
    Source: process.env.AWS_SOURCE_EMAIL || 'support@focusai.net' || 'bhise.suyog@gmail.com', // Ensure Source is always a string
  }

  // Send email via AWS SES
  ses.sendEmail(params, (err, data) => {
    if (err) {
      console.log('Error sending email:', err)
    } else {
      console.log('Email sent:', data)
    }
  })
}

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET

  if (!WEBHOOK_SECRET) {
    throw new Error('Please add CLERK_WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local')
  }

  // Await headers for signature verification
  const headerPayload = await headers()  // Await headers()
  const svix_id = headerPayload.get('svix-id')
  const svix_timestamp = headerPayload.get('svix-timestamp')
  const svix_signature = headerPayload.get('svix-signature')

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Error occurred -- no svix headers', {
      status: 400,
    })
  }

  // Get the body (payload) of the request
  const payload = await req.json()
  const body = JSON.stringify(payload)

  // Create a new Svix instance with your secret
  const webhook = new Webhook(WEBHOOK_SECRET)

  let evt: any  // Explicitly define the type of `evt` as `any` for flexibility

  // Verify the webhook signature
  try {
    evt = webhook.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    })
  } catch (err) {
    console.error('Error verifying webhook:', err)
    return new Response('Error occurred', {
      status: 400,
    })
  }

  const eventType = evt.type

  if (eventType === 'user.created') {
    const { id, email_addresses, first_name, last_name } = evt.data

    if (!id || !email_addresses) {
      return new Response('Error occurred -- missing data', {
        status: 400,
      })
    }

    const userEmail = email_addresses[0].email_address
    const userName = first_name || last_name || 'User'

    // Send welcome email using AWS SES
    sendWelcomeEmail(userEmail, userName)

    return new Response('Welcome email sent', { status: 200 })
  }

  if (eventType === 'user.deleted') {
    const { id, email_addresses, first_name, last_name } = evt.data

    if (!id || !email_addresses) {
      return new Response('Error occurred -- missing data', {
        status: 400,
      })
    }

    const userEmail = email_addresses[0].email_address
    const userName = first_name || last_name || 'User'

    // Send goodbye email using AWS SES
    sendGoodbyeEmail(userEmail, userName)

    return new Response('Goodbye email sent', { status: 200 })
  }

  return new Response('Event ignored', { status: 200 })
}

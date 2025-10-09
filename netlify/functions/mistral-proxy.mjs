import { Mistral } from "@mistralai/mistralai";

const apiKey = process.env.MISTRAL_API_KEY;

if (!apiKey) {
  console.error("MISTRAL_API_KEY is not set in Netlify environment variables.");
}

const client = new Mistral({ apiKey: apiKey });

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: "Method Not Allowed" }),
    };
  }

  try {
    const { userPrompt } = JSON.parse(event.body);

    if (!userPrompt) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "Missing userPrompt in request body.",
        }),
      };
    }

    const response = await client.chat.complete({
      model: "mistral-tiny",
      messages: [{ role: "user", content: userPrompt }],
    });

    const modelResponse = response.choices[0].message.content;

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ response: modelResponse }),
    };
  } catch (error) {
    console.error("Mistral API Error:", error.message);
    return {
      statusCode: 500,
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({
        message:
          "Internal Server Error. Check Netlify logs for API key or connectivity issues.",
        detail: error.message,
      }),
    };
  }
};

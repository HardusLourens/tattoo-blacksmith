require("dotenv").config()
const express = require("express")
const bodyParser = require("body-parser")
const cors = require("cors")
const OpenAI = require("openai")
// import OpenAI from "openai"

const app = express()
const { OPENAI_API_KEY } = process.env

// old way => v3 to v4 migration
// const configuration = new Configuration({
//     apiKey: OPEN_API_KEY
// })
// const openai = new OpenAIApi(configuration)
const openai = new OpenAI({
    apiKey: OPENAI_API_KEY
})

app.use(bodyParser.json())
app.use(cors())

app.listen(8080, () => {
    console.log('server started again again')
})

app.post("/create", async (req, res) => {
    const { prompt, style, size } = req.body;
    
    // Style-specific prompt enhancements
    const stylePrompts = {
        blackwork: {
            style: "professional blackwork tattoo design, high contrast black ink, ",
            artists: "inspired by artists like Gakkin, Jondix, or Lewisink, ",
            techniques: "utilizing dotwork, bold solid blacks, and precise linework, ",
            characteristics: "with balanced negative space and flowing composition"
        },
        neotraditional: {
            style: "neo-traditional tattoo design, bold lines with refined details, ",
            artists: "in the style of Jeff Gogue, Hannah Flowers, or Emily Rose Murray, ",
            techniques: "using decorative elements, dynamic shading, and illustrative qualities, ",
            characteristics: "with rich detail and elegant composition"
        },
        japanese: {
            style: "traditional Irezumi Japanese tattoo design, ",
            artists: "inspired by masters like Horiyoshi III or Shige, ",
            techniques: "featuring bold outlines and traditional motifs, ",
            characteristics: "with dynamic flow (hikitsuke) and water/wind bars (gakubori)"
        },
        minimalist: {
            style: "contemporary minimalist tattoo design, ",
            artists: "in the style of Dr. Woo or Mr. K, ",
            techniques: "using fine single-needle technique, ",
            characteristics: "with deliberate negative space and precise geometric elements"
        },
        illustrative: {
            style: "illustrative tattoo design, artistic and detailed, ",
            artists: "inspired by Kelly Doty or David Hale, ",
            techniques: "combining fine linework with painterly elements, ",
            characteristics: "with dynamic composition and artistic flair"
        }
    };

    const sizeConsiderations = {
        small: "design must be legible at 2-3 inches, avoid excessive detail that would blur",
        medium: "balanced detail suitable for 4-6 inch application",
        large: "intricate details can be included, suitable for 7+ inch application"
    };

    try {
        const selectedStyle = stylePrompts[style];
        const enhancedPrompt = `
            Create a ${selectedStyle.style}
            ${selectedStyle.artists}
            ${selectedStyle.techniques}
            ${selectedStyle.characteristics}.
            The design should incorporate: ${prompt}.
            ${sizeConsiderations[size]}.
            Ensure the design follows tattoo fundamentals:
            - Clear readable silhouette
            - Appropriate line weights
            - Sustainable detail density
            - Strong contrast for longevity
            Render as a high-resolution tattoo design on white background.
        `.replace(/\s+/g, ' ').trim();

        const response = await openai.images.generate({
            model: 'dall-e-2',
            prompt: enhancedPrompt,
            n: 1,
            size: "1024x1024"
        });

        res.send(response.data[0].url);
    } catch (err) {
        console.error('Error:', err);
        res.status(500).send(err.message);
    }
})
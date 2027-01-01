# Minutes Studio

Turn rough meeting notes into clean minutes using Google Gemini. Requires Python 3.9+ and a Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey). No packages are required.

## Run

1. Copy `.env.example` to `.env` in this folder.
2. Replace `your-key-here` in `.env` with your Gemini API key.
3. Open PowerShell in this folder and run

```powershell
python app.py
```

Open http://127.0.0.1:8501 if the browser does not open automatically. Stop the app with Ctrl+C.

Alternatively, set `GEMINI_API_KEY` in your environment. Environment variables take precedence over values in `.env`. The app also accepts `GOOGLE_API_KEY`.

## Optional settings

Set `GEMINI_MODEL` to change the model. The default is `gemini-3.5-flash-lite`.

For estimated costs, set `INPUT_COST_PER_MILLION` and `OUTPUT_COST_PER_MILLION` to your model's USD prices per million tokens. Output usage includes reported thinking tokens. Estimates may differ from bills due to caching, pricing tiers and other adjustments. See [Gemini pricing](https://ai.google.dev/gemini-api/docs/pricing).

The key stays on the local server. Notes are sent to Google when you generate minutes. API requests may incur charges.


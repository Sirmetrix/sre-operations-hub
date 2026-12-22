# SHRII RAM ENTERPRISESZ — website

## Google Maps reviews (optional)

Google par aayi reviews website par automatic dikhane ke liye server
environment variable chahiye:

- `GOOGLE_PLACES_API_KEY` — Google Cloud Console me **Places API (New)**
  enable karke banayi gayi API key. Key ko sirf Places API tak restrict
  karo. Ye key sirf server par use hoti hai, browser me kabhi nahi jaati.

Netlify par: Site settings → Environment variables → `GOOGLE_PLACES_API_KEY`
add karo, phir redeploy karo.

Notes:
- Google Places API ek baar me zyada se zyada **5 reviews** deta hai.
- Reviews 12 ghante cache hoti hain, isliye nayi Google review website par
  aane me kuch ghante lag sakte hain.
- Key na ho ya API fail ho to website par sirf manual/approved reviews
  dikhti hain — site break nahi hoti. Admin → Customer Reviews me Google
  connection ka status dikhta hai.
- Manual review add/approve Admin se pehle ki tarah chalta rehta hai.

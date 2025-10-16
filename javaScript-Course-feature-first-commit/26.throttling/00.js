// Throttling

// 👉 Throttling में function fixed interval पर ही execute होता है, चाहे event कितनी भी बार trigger हो।

// मतलब हर बार event fire होने पर function call नहीं होगा, सिर्फ time gap पूरा होने पर call होगा।


// Scroll event पर:
// अगर user लगातार scroll कर रहा है, तो function हर 1 second में ही चलेगा, बीच के calls ignore होंगे।

// Real-life Use Cases

// Window resize → लगातार resize events को control करना।

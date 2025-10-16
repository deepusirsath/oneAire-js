// Debouncing क्या है?

// 👉 Debouncing एक technique है जो बार-बार होने वाले function calls को control करता है।

// जब कोई event (जैसे typing, resize, scroll, button click) बार-बार trigger होता है, तो debounce function थोड़ी देर इंतज़ार करता है।

// अगर उस दौरान event फिर से trigger हो जाए → timer reset हो जाता है।

// सिर्फ आख़िरी बार वाला call execute होता है।


// Real-life Use Cases

// Search bar → हर type पर API call avoid करना।

// Window resize → लगातार resize events को control करना।

// Button clicks → बार-बार click से multiple calls रोकना।

// 🔑 संक्षेप में:
// Debouncing = Event trigger होने के बाद थोड़ी देर wait करना और सिर्फ आख़िरी event पर function execute करना।
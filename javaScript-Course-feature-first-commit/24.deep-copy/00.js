// Deep Copy (गहरी कॉपी)

// Deep copy में object/array की हर लेवल तक की values की नई copy बनती है।

// Nested object/array भी पूरी तरह अलग कॉपी बनते हैं।

// एक में बदलाव करने से दूसरे पर कोई असर नहीं पड़ता।


let original = {
    name: "Deepu",
    address: {
      city: "Delhi",
      pincode: 110001,
    },
  };
  
  // Deep copy (modern JS में structuredClone)
  let deepCopy = structuredClone(original);
  
  deepCopy.name = "Lakshit";        // ✅ सिर्फ copy बदलेगा
  deepCopy.address.city = "Mumbai"; // ✅ सिर्फ copy बदलेगा
  
  console.log(original.name);       // "Deepu"
  console.log(original.address.city); // "Delhi"

  
//  कॉपी बनाने के तरीके
// Deep Copy:

// structuredClone(obj) ✅ (best modern तरीका)

// JSON.parse(JSON.stringify(obj)) ⚠️ (लेकिन functions, undefined, Date वगैरह खो जाते हैं)

// lodash.cloneDeep(obj) (library से)
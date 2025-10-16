// Event Capturing (Trickling Phase)

// Event Capturing का मतलब है कि event सबसे पहले document → body → parent → child होते हुए नीचे जाता है।

// अगर हमने capturing mode enable किया है तो parent पहले react करेगा और फिर child।

function App() {
  const handleParentCapture = () => console.log("Parent Capture");
  const handleParentBubble = () => console.log("Parent Bubble");
  const handleChild = () => console.log("Child Clicked");

  return (
    <div
      onClickCapture={handleParentCapture} // capturing phase
      onClick={handleParentBubble} // bubbling phase
      style={{ padding: 20, background: "lightblue" }}
    >
      Parent
      <button onClick={handleChild}>Click Me</button>
    </div>
  );
}


// Parent Capture
// Child Clicked
// Parent Bubble

// Event Bubbling in JavaScript

// Event bubbling का मतलब है → जब हम किसी child element पर event trigger करते हैं,
// तो event पहले उसी element पर चलता है और फिर parent → grandparent → document तक ऊपर propagate होता है

// How to stop event bubbling?
// event.stopPropagation() या event.stopImmediatePropagation() का उपयोग कर सकते हैं।

<>
  <div id="parent" style="padding:20px; background:lightblue;">
    Parent
    <button id="child">Click Me</button>
  </div>

  <script>
    document.getElementById("parent").addEventListener("click", (){" "}
    {console.log("Parent clicked")});
    document.getElementById("child").addEventListener("click", (){" "}
    {console.log("Child clicked")});
  </script>
</>;

// Output (जब button पर click करोगे):
// Child clicked
// Parent clicked

// Example (React):

function App() {
  const handleParent = () => console.log("Parent clicked");
  const handleChild = () => console.log("Child clicked");

  return (
    <div
      onClick={handleParent}
      style={{ padding: 20, background: "lightblue" }}
    >
      Parent
      <button onClick={handleChild}>Click Me</button>
    </div>
  );
}


// Output (जब button पर click करोगे):
// Child clicked
// Parent clicked
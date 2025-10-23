function upDate(previewPic) {
  // Step 1: Confirm event trigger
  console.log("Mouse over event triggered!");

  // Step 2: Check what image is being hovered
  console.log("Alt text:", previewPic.alt);
  console.log("Image source:", previewPic.src);

  // Step 3: Get the big display div
  const displayDiv = document.getElementById('image');

  // Step 4: Change the text of the display area
  displayDiv.innerHTML = previewPic.alt;

  // Step 5: Change the background image of the display area
  displayDiv.style.backgroundImage = `url('${previewPic.src}')`;
}

function unDo() {
  // Step 1: Confirm the event triggered
  console.log("Mouse out event triggered!");

  // Step 2: Get the big display div
  const displayDiv = document.getElementById('image');

  // Step 3: Reset the background and text
  displayDiv.style.backgroundImage = "url('')";
  displayDiv.innerHTML = "Hover over an image below to display here.";
}



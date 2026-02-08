function uploadImage() {
    const fileInput = document.getElementById('fileInput');
    const file = fileInput.files[0];
  
    if (!file) {
      alert("Please select a file first.");
      return;
    }
  
    const reader = new FileReader();
    reader.onloadend = function () {
      const base64Image = reader.result.replace(/^data:image\/\w+;base64,/, '');
  
      const formData = new FormData();
      formData.append('image', base64Image);
  
      // Replace 'YOUR_API_KEY' with your actual ImgBB API key
      const apiKey = '1ab66db73c2a113829924a2e38ad26c0';
  
      fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
        method: 'POST',
        body: formData
      })
      .then(response => response.json())
      .then(result => {
        const imageUrl = result.data.url;
        const postValue = {imageUrl}
        fetch('https://backend-iota-snowy-68.vercel.app/api/postslider', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(postValue)
          })
          .then(response => response.json())
          .then(result => {
            window.confirm('wow sended !!') 
            location.reload(true);
          })

        document.getElementById('preview').innerHTML = `<img src="${imageUrl}" alt="Uploaded Image" width="200">`;
      })
      .catch(error => {
        console.error('Upload failed:', error);
      });
    };
  
    reader.readAsDataURL(file);
  }
  
// fetch image data
async function loadSliders() {
  const container = document.getElementById("current-slider");
  container.innerHTML = ""; // clear before re-render

  const response = await fetch("https://backend-iota-snowy-68.vercel.app/api/getsliderimages");
  const sliders = await response.json();

  sliders.forEach(slider => {
    const sliderDiv = document.createElement("div");
    sliderDiv.className = "slider-item";
    sliderDiv.innerHTML = `
      <img src="${slider.imageUrl}" alt="Slider Image" />
      <div class="slider-controls">
        <button onclick="deleteSlider('${slider._id}')">Delete</button>
      </div>
    `;
    container.appendChild(sliderDiv);
  });
}
async function deleteSlider(id) {
  if (!confirm("Are you sure you want to delete this slider?")) return;

  const res = await fetch(`https://backend-iota-snowy-68.vercel.app/api/deletesliderimages/${id}`, {
    method: "DELETE",
  });
  const data = await res.json();
  if (data.acknowledged) {
    alert("Deleted successfully");
    loadSliders(); // Refresh the list
    location.reload(true);
  } else {
    alert("Delete failed: " + (data.message || "Unknown error"));
  }
}
// Load sliders on page load
loadSliders();

// ...................................


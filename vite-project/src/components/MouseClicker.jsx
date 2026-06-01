function MouseClicker() {
  function handleButtonClick(event) {
    console.log(event.currentTarget.name);
  }

  function handleImageClick(event) {
    console.log(event.target.src);
    event.stopPropagation();
  }

  return (
    <button name="one" onClick={handleButtonClick}>
      Click me
      <img
        src="https://placehold.co/100x100"
        alt="placeholder"
        onClick={handleImageClick}
      />
    </button>
  );
}

export default MouseClicker;
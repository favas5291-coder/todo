function CustomButton({text,type="button" ,clickFnc}) {
  return (
    <>
      <button className="login-btn"
      type={type}
      onClick={clickFnc} 
      >
        {text}
      </button>
    </>
  );
}

export default CustomButton;

const Button = (props) => {
  const { disabled, label, onClick } = props;
  return (
    <button disabled={disabled} onClick={onClick}>
      {label}
    </button>
  );
};

export default Button;

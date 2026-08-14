const Card = ({children, bg = 'bg-sky-100'}) => {
  return (
    <div
      className={`${bg} p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-200`}
    >
      {children}
    </div>
  );
}

export default Card;
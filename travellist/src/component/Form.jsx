import { useState } from "react";

const Form = ({onHandleevent}) => {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);



  const handleSubmite = (e) => {
    e.preventDefault();
    if(!description) return;
    const newItem = {description,quantity,packed:false,id:Date.now()}
    setDescription('')
    setQuantity(1)
    onHandleevent(newItem)
  };

  const Eventhandler = (e) => {
    setDescription(e.target.value);
  };

  const eventSelectheander = (e) => {
    setQuantity(Number(e.target.value));
  };

  return (
    <form className="add-form" onSubmit={handleSubmite}>
      <h4>what do you need for ur trip ?</h4>
      <select onChange={eventSelectheander}>
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="item..."
        value={description}
        onChange={Eventhandler}
      />
      <button>add</button>
    </form>
  );
};

export default Form;

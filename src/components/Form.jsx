import { useState, useEffect } from "react";

export default function Form({ moviesearch }) {
  const [formData, setFormData] = useState({
    searchterm: "",
  });

  // handleChange - updates formData when we type into form
  function handleChange (event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

 function handleSubmit (event) {
    event.preventDefault();
    moviesearch(formData.searchterm);
  };
  
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="searchterm"
          onChange={handleChange}
          value={formData.searchterm}
        />
        <input type="submit" value="submit" />
      </form>
    </div>
  );
}

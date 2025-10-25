function Button({label, onClick, variant = "primary"}){
  let className = "px-4 py-2 rounded";

  switch (variant){
    case "danger":
      className += "bg-red-500 text-white";
      break;
  }
}
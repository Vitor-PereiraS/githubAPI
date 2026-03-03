import "./styles.css";

type Props = {  
  name: string;
  onClick?: () => void;
};

export default function Button({name, onClick}: Props, ) {
  return (
    <button className="git-btn" onClick={onClick}>{name}</button>
  );
}

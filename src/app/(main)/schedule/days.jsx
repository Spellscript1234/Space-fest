import style from "./button.module.css"

function Button({day,setDayChoice}){
  return(
    <>
    <button className={style.but} onClick={()=>setDayChoice(day)}>Day-{day}</button>
    </>
  )
}

export default Button;
import ProfileCard from "./component/ProfileCard";
import Hello from "./component/Hello";
let App =()=>{

  let student={
    sname:"abc",
    sage:10,
    phno:253657376
  }
  return (
    <div className="con">
      <ProfileCard productName={"mobile"} price={"20000"} />
      <ProfileCard productName={"tv"} price={"70000"} />
      <ProfileCard productName={"laptop"} price={"60000"} />
      <ProfileCard productName={"AC"} price={"40000"} />

      <Hello stu={student}/>
    </div>
  );
}
export default App
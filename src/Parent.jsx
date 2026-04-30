import Child from "./Child";

function Parent() {
  return (
    <div className="container">
      <h1>Introduction</h1>

      <Child 
        name="Satish"
        email="satish@gmail.com"
        role="Frontend Developer"
        about="I am a passionate developer learning React"
      />

      <Child 
        name="Ravi"
        email="ravi@gmail.com"
        role="Backend Developer"
        about="I love Node.js"
      />

      <Child 
        name="Midhunya"
        email="midhunys@gmail.com"
        role="UI Designer"
        about="Creative UI designer"
      />

      <Child 
        name="Kiran"
        email="kiran@gmail.com"
        role="Full Stack Developer"
        about="Builds full applications"
      />

      <Child 
        name="kishore"
        email="kishore@gmail.com"
        role="QA Engineer"
        about="Ensures software quality"
      />
    </div>
  );
}

export default Parent;
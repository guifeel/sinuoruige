import Counter from "./counter";

const counter_data = [
  { number: 6800, title: '完成检测项目' },
  { number: 350, title: '服务行业客户', text: '+' },
  { number: 150, title: '年检测经验', text: '+' },
  { number: 4200, title: '长期合作单位', text: '+' },
]


const FactCounter = ({ counter_2 = false }) => {
  return (
    <>
      {!counter_2 && <div className="fact-counter-inner br-5 px-25 pt-80 pb-30 text-white text-center"
        style={{ background: `url(/assets/images/counter/counter-bg.jpg)` }}>
        <div className="row">
          {counter_data.map((c, i) => (
            <div key={i} className="col-lg-3 col-sm-6">
              <div className="success-item ">
                <span className="count-text">
                  <Counter number={c.number} text={c.text} />
                </span>
                <p>{c.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>}

      {counter_2 && <div className="row">
        {counter_data.map((c, i) => (
          <div key={i} className="col-lg-3 col-sm-6">
            <div className="success-item ">
              <span className="count-text">
                <Counter number={c.number} text={c.text} />
              </span>
              <p>{c.title}</p>
            </div>
          </div>
        ))}
      </div>}
    </>
  );
};

export default FactCounter;
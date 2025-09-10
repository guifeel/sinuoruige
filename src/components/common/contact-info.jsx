export const contact_info_data = {
  title: "欢迎联系我们",
  contact_info: [
    { icon: 'fas fa-phone-alt', title: '电话联系', link: "callto:+012-345-6789", subtitle: '+012-345-6789' },
    { icon: 'fas fa-envelope', title: '邮件联系', link: "mailto:info@example.com", subtitle: 'info@example.com' },
    { icon: 'fas fa-clock', title: '办公时间', text: '周一-周日 24H' },
  ]
};

const { contact_info, title } = contact_info_data;

export default function ContactInfo() {
  return (
    <div className="contact-informations text-white">
    <h3>{title}</h3>
    <ul className="contact-info">
      {contact_info.map((info, i) => <li key={i}>
        <i className={info.icon}></i>
        <div className="content">
          <span>{info.title}</span>
          {info.subtitle && <h5><a href={info.link}>{info.subtitle}</a></h5>}
          {info.text && <h5>{info.text}</h5>}
        </div>
      </li>)}
    </ul>
  </div>
  )
}

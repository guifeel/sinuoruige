import React from 'react';

const FooterContactStyle = ({ style_six, home_8 }) => {
  return (
    <>
      {/* 默认样式 */}
      {!style_six && !home_8 && (
        <>
          <li><i className="fas fa-map-marker-alt"></i> 北京市房山区良乡凯旋大街建设路18号-D25259</li>
          <li><i className="fas fa-clock"></i> 周一-周日 24H</li>
          <li><i className="fas fa-phone-alt"></i> <a href="tel:+01012345678">+010-85295536</a></li>
          <li><i className="fas fa-envelope"></i> <a href="mailto:13501002568@163.com">13501002568@163.com</a></li>
        </>
      )}

      {/* 样式六 */}
      {style_six && !home_8 && (
        <>
          <li><i className="fas fa-phone-alt"></i> <a href="tel:+01012345678">+010-85295536</a></li>
          <li><i className="fas fa-envelope"></i> <a href="mailto:13501002568@163.com">13501002568@163.com</a></li>
          <li><i className="fas fa-map-marker-alt"></i> 北京市房山区良乡凯旋大街建设路18号-D25259</li>
        </>
      )}

      {/* FooterEight 专用 */}
      {home_8 && (
        <>
          <li>
            <i className="fas fa-phone-alt"></i>
            <span><b>电话：</b> <a href="tel:+01012345678">+010-85295536</a></span>
          </li>
          <li>
            <i className="fas fa-envelope"></i>
            <span><b>邮箱：</b> <a href="mailto:13501002568@163.com">13501002568@163.com</a></span>
          </li>
          <li>
            <i className="fas fa-map-marker-alt"></i>
            <span><b>地址：</b> 北京市房山区良乡凯旋大街建设路18号-D25259</span>
          </li>
        </>
      )}
    </>
  );
};

export default FooterContactStyle;

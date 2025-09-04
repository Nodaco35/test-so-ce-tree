import React, { useContext } from 'react'
import { ThemeContext } from './ThemeContext';
import '../css/style.css'

const Content = () => {
    const context = useContext(ThemeContext);

    return (
    <div className={context.theme}>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam voluptatum aspernatur reiciendis eaque ut impedit quasi dicta, mollitia eius, quisquam similique ratione iste obcaecati laudantium possimus est, odio voluptatem eos! Expedita consequuntur, adipisci natus culpa error quod enim sed fuga.
    </div>
  )
}

export default Content

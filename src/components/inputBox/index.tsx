import { ChangeEvent,KeyboardEvent,forwardRef } from 'react';
import './style.css';

// ★ 회원가입시 input 박스들이 모두 이걸씀 어떻게 된것인가......
//properties
interface Props{
    label : string;
    type : 'text' | 'password';
    placeholder : string;
    value : string;
    onChange : (event: ChangeEvent<HTMLInputElement>) => void;
    error : boolean;

    icon? : 'eye-light-off-icon' | 'eye-light-on-icon' | 'expand-right-light-icon';
    onButtonClick? : () => void; 

    message? : string;

    onKeyDown? : (event: KeyboardEvent<HTMLInputElement>) => void;
}

// component : Input box 컴포넌트 
const InputBox = forwardRef<HTMLInputElement, Props>((props: Props,ref) => {
    
    // state : properties //
    const {label,type,error,placeholder,value,icon,message} = props;
    const { onChange,onButtonClick,onKeyDown } = props;

    //event handler : 키이벤트 처리함수
    const onKeyDownHandler = (event : KeyboardEvent<HTMLInputElement>) => {
        if(!onKeyDown) return;
        onKeyDown(event);
    }

    // render : Input box 컴포넌트
    return(
        <div className="inputBox">
            <div className='inputbox-label'>{label}</div>
            <div className={error ? 'inputbox-container-error' : 'inputbox-container'}>
                <input ref={ref} type={type} className='input' placeholder={placeholder} value={value} onChange={onChange} onKeyDown={onKeyDownHandler}/>
                {onButtonClick !== undefined && (
                    <div className='icon-button' onClick={onButtonClick}>
                        {icon !== undefined && (
                            <div className={`icon ${icon}`}></div>
                        )}
                    </div>
                )} 
            </div>
            { message !== undefined &&(
                <div className='inputbox-message'>{message}</div>
            )}
                
        </div>
    )
});

export default InputBox;
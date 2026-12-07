import { ChangeEvent, Dispatch,KeyboardEvent,SetStateAction,forwardRef } from 'react';
import './style.css';

//properties
interface Props{
    label : string;
    type : 'text' | 'password';
    placeholder : string;
    value : string;
    setValue : Dispatch<SetStateAction<string>>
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
    const { setValue,onButtonClick,onKeyDown } = props;

    //event handler : input값 변경 이벤트함수
    const onChangeHandeler = (event : ChangeEvent<HTMLInputElement>) => {
        //const value = event.target.value;
        const { value } = event.target;
        setValue(value);
    }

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
                <input ref={ref} type={type} className='input' placeholder={placeholder} value={value} onChange={onChangeHandeler} onKeyDown={onKeyDownHandler}/>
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
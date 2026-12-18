import React, { ChangeEvent, useEffect, useRef, useState } from 'react'
import './style.css';
import { useBoardStore, useLoginUserStore } from '../../../stores';
import { useNavigate } from 'react-router-dom';
import { MAIN_PATH } from '../../../constant';
import { useCookies } from 'react-cookie';

// component : 게시물 작성 화면 컴포넌트
export default function BoardWrite() {
  
  // state : 제목 영역 ref 상태
  const titleRef = useRef<HTMLTextAreaElement | null>(null);

  // state : 본문 영역 ref 상태
  const contentRef = useRef<HTMLTextAreaElement | null>(null);

  // state : 이미지 입력 요소 참조 상태
  const imageInputRef = useRef<HTMLInputElement | null>(null);

  // state : 게시물 상태
  const { title,setTitle } = useBoardStore();
  const { content,setContent } = useBoardStore();
  const { boardImageFileList,setBoardImageFileList } = useBoardStore();
  const { resetBoard } = useBoardStore();

  // state : 쿠키상태
  const [cookies,setCookies] = useCookies();

  // state : 로그인 유저상태
  //const { loginUser } = useLoginUserStore();

  // state : 게시물 이미지 미리보기 URL 상태
  const [imageUrls,setImageUrls] = useState<string[]>([]);

  // function : 네비게이트 함수
  const navigate = useNavigate();

  // event handler : 제목 변경 이벤트 처리
  // const onTitleChangeHandler = (e : ChangeEvent<HTMLInputElement>) =>{
  //   const { value } = e.target;

  //   setTitle(value);
  // }

  // event handler : 내용 변경 이벤트 처리
  const onTitleChangeHandler = (e : ChangeEvent<HTMLTextAreaElement>) =>{
    const { value } = e.target;

    setTitle(value);

    if ( !titleRef.current ) return;
    titleRef.current.style.height = 'auto';
    titleRef.current.style.height = `${titleRef.current.scrollHeight}px`;
  }

  // event handler : 내용 변경 이벤트 처리
  const onContentChangeHandler = (e : ChangeEvent<HTMLTextAreaElement>) =>{
    const { value } = e.target;

    setContent(value);

    if ( !contentRef.current ) return;
    contentRef.current.style.height = 'auto';
    contentRef.current.style.height = `${contentRef.current.scrollHeight}px`;
  }

  // event handler : 이미지 업로드 버튼 클릭 이벤트 처리
  const onImageUploadButtonClickHandler = () =>{
    if ( !imageInputRef.current ) return;

    imageInputRef.current.click();
  }

  // event handler : 이미지 변경 이벤트 처리
  const onImageChangeHandler = (e : ChangeEvent<HTMLInputElement>) =>{
    if ( !e.target.files  || !e.target.files.length ) return;

    const file = e.target.files[0];

    //미리보기용
    const imageUrl = URL.createObjectURL(file);
    const newImageUrls = imageUrls.map(item => item);
    newImageUrls.push(imageUrl);
    setImageUrls(newImageUrls);

    //이미지 업로드용
    const newBoardImageListFileList = boardImageFileList.map(item => item);
    newBoardImageListFileList.push(file);
    setBoardImageFileList(newBoardImageListFileList);

    if ( !imageInputRef.current ) return;
    imageInputRef.current.value = '';
  }

  // event handler : 이미지 닫기버튼 클릭 이벤트 처리
  const onImageCloseButtonClickHandler = ( deleteIndex : number ) => {
    if ( !imageInputRef.current ) return;

    imageInputRef.current.value = '';

    const newImageUrls = imageUrls.filter((url,index) => index !== deleteIndex );

    setImageUrls(newImageUrls);

    const newBoardImageListFileList = boardImageFileList.filter((file,index) => index !== deleteIndex);
    setBoardImageFileList(newBoardImageListFileList);
  }

  // effect : 마운트 실 실행할 함수
  useEffect(()=>{
    const accessToken = cookies.accessToken;
    
    if( !accessToken ) {
    navigate(MAIN_PATH());
      return;
    }

    resetBoard();
  },[]);

  // render : 게시물 작성 화면 렌더링
  return (
    <div id='board-write-wrapper'>
      <div className='board-write-container'>
        <div className='board-write-box'>
          <div className='board-write-title-box'>
            {/* <input className='board-write-title-input' type='text' placeholder='제목을 작성해주세요.' value={title} onChange={onTitleChangeHandler}/> */}
            <textarea ref={titleRef} className='board-write-title-textarea' rows={1} placeholder='제목을 작성해주세요.' value={title} onChange={onTitleChangeHandler}/>
          </div>
          <div className='divider'></div>
          <div className='board-write-content-box'>
            <textarea ref={contentRef} className='board-write-content-textarea' placeholder='본문을 작성해주세요.' value={content} onChange={onContentChangeHandler}/>
            <div className='icon-button' onClick={onImageUploadButtonClickHandler}>
              <div className='icon image-box-light-icon'></div>
            </div>
            <input ref={imageInputRef} type='file' accept='image/*' style={{display:'none'}} onChange={onImageChangeHandler}/>
          </div>
          <div className='board-write-images-box'>
            { imageUrls.map((imageUrl, index) =>
            <div className='board-write-image-box'>
              <img className='board-write-image' alt="" src={imageUrl}/>
              <div className='icon-button image-close' onClick={() => onImageCloseButtonClickHandler(index)}>
                <div className='icon close-icon'></div>
              </div>
            </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

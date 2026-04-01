import "/src/assets/style.scss";
export default function () {
  return (
    <>
      <div className='section hero'>HERO</div>
      <div className='section'>
        <div className='section__inner container'>
          <div className='section__top'>
            <h1>TITLE section</h1> <span>label</span>
          </div>
          <div className='cards'>
            <div className='card'>
              <div className='card__body'>
                <div className='card__title'>Test 1</div>
                <div className='card__text'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Rem exercitationem eos voluptas excepturi laboriosam, quo sunt iure. Quae, quas atque.</div>
              </div>
              <div className='card__poster'>
                <img src='/src/assets/poster.jpg' />
              </div>
            </div>
            <div className='card'>
              <div className='card__body'>
                <div className='card__title'>Test 2</div>
                <div className='card__text'>
                  <p>test set sstse tss</p>
                  <p>test set sstse tss</p>
                  <p>test set sstse tss</p>
                  <p>test set sstse tss</p>
                  <p>test set sstse tss</p>
                  <p>test set sstse tss</p>
                  <p>test set sstse tss</p>
                </div>
              </div>
              <div className='card__poster'>
                <img src='/src/assets/poster.jpg' />
              </div>
            </div>
            <div className='card'>
              <div className='card__body'>
                <div className='card__title'>Test 3</div>
                <div className='card__text'>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti veritatis corrupti tenetur repudiandae! Quae id fugiat dolore esse. Tempore, aliquam.</p>
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti veritatis corrupti tenetur repudiandae! Quae id fugiat dolore esse. Tempore, aliquam.</p>
                </div>
              </div>
              <div className='card__poster'>
                <img src='/src/assets/poster.jpg' />
              </div>
            </div>
            <div className='card'>
              <div className='card__body'>
                <div className='card__title'>Test 3</div>
                <div className='card__text'>
                  <ul>
                    <li>tes 1</li>
                    <li>asdas d2</li>
                    <li> asdasd 3</li>
                    <li>sadasda sd4</li>
                    <li>as dasd as d5</li>
                  </ul>
                </div>
              </div>
              <div className='card__poster'>
                <img src='/src/assets/poster.jpg' />
              </div>
            </div>
          </div>

          <div className='section__actions'>
            <button>Test</button>
            <button>Test 2</button>
          </div>
        </div>
      </div>
      <div className='section hero'>FOOTER</div>
    </>
  );
}

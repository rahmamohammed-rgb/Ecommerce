import { Vortex } from 'react-loader-spinner'

export default function Loader() {
    return (
        <div className='d-flex justify-content-center align-items-center h-100'>
            <Vortex
                visible={true}
                height="80"
                width="80"
                ariaLabel="vortex-loading"
                wrapperStyle={{}}
                wrapperClass="vortex-wrapper"
                colors={['red', 'green', 'blue', 'yellow', 'orange', 'purple']}
            />
        </div>
    )
}
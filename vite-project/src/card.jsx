export default function Card() {

    const div = {
        border: '2px solid gray',
        borderRadius: '20px',
        padding: '2rem',
        width: '13rem'
    }

    const divImg = {
        width: '10rem',
        borderRadius: '100%',
    }

    const divA = {
        color: 'gray',
        textDecoration: 'none',
    }

    const buttondiv = {
        paddingTop: '20px'
    }

    const divButton = {
        padding: '10px',
        borderRadius: '10px',
        border: 'none',
        color: 'black',
        fontWeight: 'bold',
        backgroundColor: '#FFC570'
    }

    return (
        <div style={div}>
            <img style={divImg} src="https://scontent.fdac27-2.fna.fbcdn.net/v/t39.30808-6/601342209_869807362472817_6207209288117528155_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=53a332&_nc_eui2=AeH6mS308huEM-ti_cw1-EqCLqWkwri57fMupaTCuLnt8xdXFuiFQ0zOSVpv4N_8_2yqWmTA82X-uq4YJeaN2hyA&_nc_ohc=jphSOWUx49kQ7kNvwGEWSBs&_nc_oc=AdkKNeoD9j6oA9lqPENfvSy_wM--N6CS3jsmhalJy0jsN77XIg2Afr1x7wH5o4H_Z74&_nc_zt=23&_nc_ht=scontent.fdac27-2.fna&_nc_gid=v68n-N8rBtQ5WLfHcjQ3KQ&_nc_ss=8&oh=00_AfweqM8qvTDUxjfa3ylPPmtnoYw7LRF8zuNPFhjK8B95rg&oe=69C03BDB" alt="pfp" />
            <h3>Sayed Hasan Dipto</h3>
            <a style={divA} href="https://www.facebook.com/SayedHasanDipto25">@sayedhasandipto</a>
            <div style={buttondiv}>
                <button style={divButton}>ADD FRIEND</button>
            </div>
        </div>
    )
}
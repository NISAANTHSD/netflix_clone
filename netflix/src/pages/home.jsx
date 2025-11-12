import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useStore from './store'
import Navbar from '../components/navbar'
import Footer from '../components/footer'
import './home.css'


const Home = () => {
	const user = useStore((s) => s.user)
	const logout = useStore((s) => s.logout)
	const navigate = useNavigate()

	const handleLogout = () => {
		logout()
		navigate('/')
	}

	const movieRows = [
		{
			title: 'Most Watched',
			class: 'left',
			items: [
				{ link: 'https://www.youtube.com/watch?v=TcMBFSGVi1c', img: 'https://i.pinimg.com/736x/d5/86/19/d58619d1fe5a4ca71c57cb1afde76a0a.jpg' },
				{ link: 'https://www.youtube.com/watch?v=lV1OOlGwExM', img: 'https://westlakewire.org/wp-content/uploads/2024/04/godzilla-x-kong.jpeg' },
				{ link: 'https://www.youtube.com/watch?v=nb_fFj_0rq8', img: 'https://m.media-amazon.com/images/I/71W6Yi0j5VL._AC_UF1000,1000_QL80_.jpg' },
				{ link: 'https://www.youtube.com/watch?v=Skpu5HaVkOc', img: 'https://wallpapercat.com/w/full/1/e/7/2100707-1920x1200-desktop-hd-furious-7-background-image.jpg' },
				{ link: 'https://www.youtube.com/watch?v=18QQWa5MEcs', img: 'https://substackcdn.com/image/fetch/$s_!CcUV!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F163d9111-8d0f-4329-b368-10ecdfb45e16_1200x674.webp' },
				{ link: 'https://www.youtube.com/watch?v=6ZfuNTqbHE8', img: 'https://i0.wp.com/highschool.latimes.com/wp-content/uploads/2018/06/share-1.jpg?fit=1200%2C630&ssl=1' },
			],
		},
		{
			title: 'Trending Now',
			class: 'right',
			items: [
				{ link: 'https://www.youtube.com/watch?v=02m_KG2xzpY', img: 'https://media.assettype.com/deccanherald%2F2025-10-17%2Fvwhjy83k%2FNetflix.jpg' },
				{ link: 'https://www.youtube.com/watch?v=8aulMPhE12g', img: 'https://cdn.mos.cms.futurecdn.net/DYgiM6K3WKweaHeGBFxau5-1920-80.jpg' },
				{ link: 'https://www.youtube.com/watch?v=cL-vZZ9qpco', img: 'https://cdn.district.in/movies-assets/images/cinema/ek-chatur-naar-20473ce0-9ad0-11f0-9f16-bdf8e12e914d.jpg' },
				{ link: 'https://www.youtube.com/watch?v=WojNkusud84', img: 'https://media.assettype.com/nationalherald%2F2025-07-17%2F8gjwa8n8%2FGwCmLFW4AE3OIN.jpg' },
				{ link: 'https://www.youtube.com/watch?v=iM150ZWovZM', img: 'https://static.wixstatic.com/media/330c0f_c4e27ae5858b43e8a74715c970666308~mv2.jpg/v1/fill/w_1600,h_900,al_c/330c0f_c4e27ae5858b43e8a74715c970666308~mv2.jpg' },
				{ link: 'https://www.youtube.com/watch?v=YjTZMEbpKsc', img: 'https://www.simon-how.com/wp-content/uploads/2024/10/Dont-Move-Netflix-Horror-Review.jpg' },
			],
		},
		{
			title: 'Horror Movies',
			class: 'left',
			items: [
				{ link: 'https://www.youtube.com/watch?v=bMgfsdYoEEo', img: 'https://m.media-amazon.com/images/S/pv-target-images/d81f543dac306d16487aab89a53b90b155fb1d53b4920a7276b5d307884500f2.jpg' },
				{ link: 'https://www.youtube.com/watch?v=smTK_AeAPHs', img: 'https://cdn.gulte.com/wp-content/uploads/2023/04/et00349309-shbehfjzdy-landscape.jpg' },
				{ link: 'https://www.youtube.com/watch?v=V6wWKNij_1M', img: 'https://m.media-amazon.com/images/S/pv-target-images/cd041ddf6841d6f03d38fe96a739a8cee7320f023b486303f6cd8e98beba2d14.jpg' },
				{ link: 'https://www.youtube.com/watch?v=BU2eYAO31Cc', img: 'https://wallpapers.com/images/hd/the-exorcist-film-poster-f69rptkyultqrtnr.jpg' },
				{ link: 'https://www.youtube.com/watch?v=QF-oyCwaArU', img: 'https://i.ytimg.com/vi/m_t5RPxhfJc/maxresdefault.jpg' },
				{ link: 'https://www.youtube.com/watch?v=mTT_V0t89MI', img: 'https://assets-in.bmscdn.com/discovery-catalog/events/et00099813-pbelurtbvx-landscape.jpg' },
			],
		},
		{
			title: 'Anime',
			class: 'right',
			items: [
				{ link: 'https://www.youtube.com/watch?v=bssSj4cKsrI', img: 'https://sgimage.netmarble.com/images/netmarble/sololv/20240105/rxxx1704430473104.jpg' },
				{ link: 'https://www.youtube.com/watch?v=zVgKnfN9i34', img: 'https://m.media-amazon.com/images/S/pv-target-images/b8e2ed86a798173bccf0dd7cde8388d999fa83be744cdd003b3c1459f12f0d94._BR-6_AC_SX720_FMjpg_.jpg' },
				{ link: 'https://www.youtube.com/watch?v=x7uLutVRBfI', img: 'https://4kwallpapers.com/images/wallpapers/demon-slayer-5120x2880-22988.jpg' },
				{ link: 'https://www.youtube.com/watch?v=pkKu9hLT-t8', img: 'https://4kwallpapers.com/images/wallpapers/jujutsu-kaisen-3840x2160-19746.jpg' },
				{ link: 'https://www.youtube.com/watch?v=LV-nazLVmgo&t=26s', img: 'https://www.re-thinkingthefuture.com/wp-content/uploads/2021/11/A5963-An-architectural-review-of-Attack-on-Titan.jpg?w=999' },
				{ link: 'https://www.youtube.com/watch?v=sxufB6DxXk0', img: 'https://wallpapercave.com/wp/wp2527245.png' },
			],
		},
	]

	return (
		<div className="container">
			<Navbar />
			<div className="header-wrapper">
				<Link to="https://www.youtube.com/watch?v=KgpnfT5bgLY" target='blank'>
					<img 
						src="https://assets-in.bmscdn.com/discovery-catalog/events/et00430817-bchqnkfrhg-landscape.jpg" 
						alt="Featured Movie"  
						className='head-image'
					/>
				</Link>
			</div>

			<div className="movies-section">
				{movieRows.map((row, index) => (
					<div key={index} className="movies-container">
						<h1 className='head'>{row.title}</h1>
						<div className="scroll-row">
							{row.items.map((item, i) => (
								<div key={i} className="movie-card">
									<Link to={item.link} target='blank'>
										<img 
											src={item.img} 
											alt={`Movie ${i + 1}`} 
											className='down-image'
											loading="lazy"
										/>
									</Link>
								</div>
							))}
						</div>
					</div>
				))}
			</div>
			<Footer />
		</div>
	)
}

export default Home

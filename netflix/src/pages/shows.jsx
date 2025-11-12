import React from "react";
import { Link, useNavigate } from 'react-router-dom'
import useStore from './store'
import Navbar from '../components/navbar'
import Footer from '../components/footer'
import './shows.css';

const Shows  = () => {
	const user = useStore((s) => s.user)
	const logout = useStore((s) => s.logout)
	const navigate = useNavigate()

	const handleLogout = () => {
		logout()
		navigate('/')
	}
    const showRows = [
        {
            title: 'Your Next Watch', 
            class: 'left',
            items: [
                { link: 'https://www.youtube.com/watch?v=VSxf9sKVtxM', img: 'https://occ-0-4994-2164.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABUg2I7YUU8CvYgSd5g-i75jdvsXrNqjglNZN1Yi2vCEjWDgX7-KTviirTAkatE0lCmKvkHjKc_quoMGov7766Idlx1XpgLNgXhOUfKXfe3d9A5r2CG-BMMf5a0Q5Um1f8tFu.jpg?r=5ea' },
                { link: 'https://www.youtube.com/watch?v=ParNFuCGnPM', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABQJ0Yz-YPTak5hpURGrTmiEI0JA16Jm58ZexWlzaxVRqB6__smVce9TeNcsfUpfI2MuvAM24KJxSTHGQT2w4VN8PVRnS0egVZaDlCAVK0MTwFEm8MME66W5lNjtQo8CMQQnCY4bn-J6pzCaPEoU3uY7dN0mL4yUaAUCGIFwCqbvuxNe0vtNFHCmPCtzmZeEBExL2kOE8I1B7cLIGVj91BnVWsoYL94jObMRUxlCo-xCD90AyuojDejqK2_TKnuYP.jpg?r=d26' },
                { link: 'https://www.youtube.com/watch?v=zgGTVaG2UiQ', img: 'https://occ-0-4994-2164.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABaUFLq7jpJWSxQqVcOSpOBWqLFJWjcpAyn-i-IJ72rMAWYNySnwOPFbAn4DMltpkbmAG7wZ3IDt3gh6U1YJ39R0dCXaFSaXFvog0z_gJIPTZEwuLYzh9wxJ2QgBqa_Z1av8z.jpg?r=dd2' },
                { link: 'https://www.youtube.com/watch?v=PssKpzB0Ah0' , img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABd-zvGdG6cS3eGpsr7_NYZ8HyyZ0q12Ol85KPK-M0_2zDB9eAoYn0ZSJPcGZiCuLk74ATGUeJGjSYsf8k2XaFdvh0mYjxZZz1pQncWaNnkoXgHW1wyM78YAy6sc43q4uprgHU6gphnmNMTKAboDgRVgdncFbetZstGPB7Tpf6imMxRBG8bfm_pr1-fKK86T1ioV7Uo97xBFsy53nCJnkLK6eXu5zTVbj0Hs-PkXTbeDh5L5Y6xToKbS-3Ot9k9X1aauDqkofy7-kE444otElr2MR0UAFxuWl-PDwMiWD0CMEvYcPRRJ4nhDC3rTuVzDgqyOhERigv5dL0AtgDsT9rcRyWdhL_lZXjMUKsM_f3yzXSPai1woiOq5NYgZaIpABVr6KhdxI9SjhhRIZxQZo.jpg?r=c68'},
                { link: 'https://www.youtube.com/watch?v=03u4xyj0TH4' , img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABXdk0EMfMtsYHJU2uidUmUHSfTANw1MKJR6qca2JjuTgdoPbCbECfIEuiT2uwlbMErCZynFsm3WWo9u55Qjaz60jDsM_Eehyc78sIFjEebRvdf0Aoqf_qOWVMAYw2VWFz_1T.jpg?r=433' },
                { link: 'https://www.youtube.com/watch?v=Lhpu3GdlV3w' , img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABS1WSqsKT1OPiv9riD6Uf0NTpOh7PN96C5IuFzBIDLw_V4jKvDfr9H3H-JfuWQ_G-Q9R41dHJSDyLvKpWCJkGlyPU1TTyS9MulE.jpg?r=1fc'},
                { link: 'https://www.youtube.com/watch?v=GUo9PKtwjHw' , img:'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABYAvKWyUgpO2JzvLUK83xpXS3CNSj-8PSHEPtnBkd06Fmu0ZtxZ3FcW8B-TmWxr7o5n2e50EnM1ziuTgLuzeAksan1YtoOoKx8zKw3xLjct2krGkJ1DeftviWZmVr1wD6iF0zzg6Dkn4ThPpvyXewnaQkA5RTEtGOEAMRZUJ20tnx0KKNA6o4eKq4qmyPbI.jpg?r=98e'},
                { link: 'https://www.youtube.com/watch?v=_InqQJRqGW4' , img:'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABUmLgKmFrl2Tq5jDmIBIdp-L6_fRFsTE7KslWARHa4Yb8f8q32MOBiACOoYAGFn4k8Pc_1P7QlN-F41Btkx4q8bp2gg0yA4kCWxamkIcyRVtyIoln6PDWQVi1_IAZHe4PALj.jpg?r=326'},
                { link: 'https://www.youtube.com/watch?v=IN5TD4VRcSM', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABdOdSuAwEvu_jZKZr4g_GHiP3YpfGSkqDi5yisAEpNVwAv-raxL1fcezQZn4aEu7ixtzlsbRg2GlY2_dkqo9QJyaJgz0Qkr1tH76wgOK9ulsSgZDe_QhgqxBTPeTJgIRGGSI.jpg?r=d40' },
            ]
        },
        {
            title: 'Popular Shows', 
            class: 'left',
            items: [
                { link: 'https://www.youtube.com/watch?v=5Dmr5rktfGY', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABUtQwMeLX99-TRtELBwgNG9TOFBqVbb8jmZuaKrZh0Yxff68hqVOuxsvynxRD1AIN9l1-F2YzdROrQ9paH5iMUJknVTTO5xnItgElVnX3RIz3J4KbwX_0db7vW_bCP3jVn3n.jpg?r=533' },
                { link: 'https://www.youtube.com/watch?v=BwA8db6R3G0', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABY6NFt50sCc79bebp5YK9oFpmfKKyd6t-MktAuPcrHbWFsR3wLbUBBnsJWRzqEmEeoHp1-mWD0I3OcKGll0vEjLe1BWHHFDgzxD4dRV08RaC3k4bIVb2nQNKkaBa17XXDNfr.jpg?r=cf2'},
                { link: 'https://www.youtube.com/watch?v=XneHBxjMg_Y', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABde5G6alJswKYJZcb-sRu8gRGyLx_aSc6cuL-ZMt_EPWCTqkQkwgD5LjZImdBJabYfnpq2FmoyKv6ygT8jTMq_OnWBVjjMKzx-PMp0sKC2iMIB31gjXsF_SCzdr4MrualTbN.jpg?r=4a8'},
                { link: 'https://www.youtube.com/watch?v=V8Yo_nxY9qs', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABQNK3u5WdarBDF0cNYho9ua4A4d1lWqH1P6xBOyW0cLkaP8AzgD4WnH17DFC5u8TM7zG4MIXGKpFuCDeOJMfUEgxRmBQmX-88S97eO981epQIRe65IC-rz_am-MLh8p15H3j.jpg?r=93f'},
                { link: 'https://www.youtube.com/watch?v=FMdRr0bBiRQ', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABaZpQpeLhPERSq5r7-DIO3iBPSdXjeINdAU3M1E9uqrrU8G7h8j6fBDJ_QilFlUoD10SFHsIyQquXENU1LfaVh2GJRy0NiXXGw4m6LstlJVVVPbiwOK7yi6R3GlJTZFkV75n.jpg?r=02f'},
                { link: 'http://youtube.com/watch?v=Tln328Upic0', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABV6JFPZkINzvXi0HXYvdaCBLslPhvkvF5_WFIG2NNoHGCtjDFNhhyxBxu1O9ABXcVjdSqv29Wt3DhYN2--jPLmk8GnbAvarja9zgTdLzB0JdALcOy-b7WNGk8Jf2u6POLILx.jpg?r=81c'},
                { link: 'https://www.youtube.com/watch?v=6PcY7fn3ptc', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABXu5bDLFJjZbvmgZhMidQcA6gZaPnGGIX4QkrDEPLKdMf9IKbO-C86IODxnAmz0KmPd-0J2K4qyTBtu8P-cgS1t62tMJGwfgQYq9WqISrtj4sP3ZruFL6qDZZoWUI2gFa99j.jpg?r=377'},
                { link: 'https://www.youtube.com/watch?v=aG8KWYko8VY', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABQY1CJ6Yn7pBHkI7QPMgJ60WC9JJ3S1Y8LhsHUInz3HGJDEWPUH9cEXZoERDveKrm4v4pmTJbZH__DH4ROQUPUc8az8gE3WdwRKGCyEB8H75Uzdtz3ScMvC3ElgOXVZRNout.jpg?r=19c'},
                { link: 'https://www.youtube.com/watch?v=iD3TZ_Xxc14', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABeDT1FlJlXqkqQCwJ2KdvTiIOIB_VPByvuDZ3EDuZZwFODY9WcKWgOz61ycu3Rm5SffwmK_QRUJCdZKTMH32UtgB1CQ9Ltae7XLsx2KQsYde9XkeOIR0RHDv6mjD-NlK2oKD.jpg?r=5da'},
            ]
        },
        {
            title: 'Anime',
            class: 'left',
            items: [
                {link : 'https://www.youtube.com/watch?v=-aODxjsyIIg', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABQqVL325T6EkrRCjcE373kfWPywrdbAnddRBKFIruNXmIdyV7id8ZGKWRRLcpyhBIiDzUeNuW6eI1yl5DPJeKAySuSGfstUWpfnT6o5ta68JHJEDQGcuh-lvTq6AzT0CFd1K.jpg?r=1ec'},
                {link: 'https://www.youtube.com/watch?v=wyiZWYMilgk', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABbt4w1Q0xwQo1sLi6XPGZL7bQImp6txKnHi6uB28Yflwd0G-MVis3AlL6uZ2v1yJDDP7_kjltix5SzTToBK9ShiQlII40qsRB74.jpg?r=535'},
                {link: 'https://www.youtube.com/watch?v=pkKu9hLT-t8', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABRWEloAcZAXXIkUAe8mjfgvGBKkZZ1AMOsyEwWIUxQtdqJsU3TdmBo1n8WwESdVCiXoJ6cAdZWRwtg8d9tqkGqTQtOLnGfjXShE.jpg?r=932'},
                {link: 'http://youtube.com/watch?v=JOGp2c7-cKc', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABR6PU8L1EUqpf6Og1zBvRwjsBSCKAyT9GtkcayCoIAXnIta5hWpmgROTmBVROw2qqf9Pto6e7s1FFI49EZoqipSkepFVEJv5vQ8.jpg?r=f99'},
                {link: 'https://www.youtube.com/watch?v=oh7bd-CDY6U', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABfhrSx98xvhBU0B190AP7ZVQ0jjAftny669avPvX1klcOs440USANIeOt5pHQyoszZg3bR6u8tkbU__qLoThMRJQ3rOB146tGh_8t8Y7tBJ3_5YpKNGNYOy6l9ZT2zCYnzGVqEeJJAjvSZgmhMxL4-_HPBDVMUGUJApDK22NXXwTZk8iIgFkcYk-jpaiYorN3UX_jX0oB0DcufwIWQ2_ogea4A5TMiG4lA.jpg?r=c46'},
                {link: 'https://www.youtube.com/watch?v=CXoluVnOiR8', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABd9MIU6ZHRdR2FjrHRSHBoZBTDmWFZIRyyjd-o4-PwY-1VB1WF_zZz5vLhJ3mREzxY5YsOUFrOOs0PrCzOKsK0EstzmoH_ArcKnbYS0ThDzDNuJdf5hoQXwhW4ErtQ--wBEOyr-Nh4JUB_KOpoHcHpfSqZKLHyzWxkVrhHc2YOITFQ2uLtn7WBRCUKIA3GVRCqoXlNwBH7BCdfbw9wu_MXgqtowZeq8f2RjUFZVhSkqMBDqZgDF8IYjUdmuozp6Qx4Ka0HPNIYiuF1I-FZdONlAvebQ0KU9B0WQmCYuOAmltFUMdkNJc54KEtgX7.jpg?r=bac'},
                {link: 'https://www.youtube.com/watch?v=f8JrZ7Q_p-8', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABZlQLyqIyCKUpYHDbmpAQ7eyoYD7RJ6ajH8-vVQFhUU5uiKFXVdJtjFIsHjRYTSGcFmsaFZLsRPGBgrPE8y8BvohrBzVbQjsk1A.jpg?r=01e'},
                {link: 'https://www.youtube.com/watch?v=EeCX8Y0a278', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABdsjw56OaCyuekhVHoo26jDVMYm5B0u3tPxw2CHRpEePNU56l44TVCVzOyiZWL0uU4lEC50ONHpxf0csFuRrcJZFcCzbIaE9LjIPtLjKQZmtjdWsu0LKIjT5dtZuqVbPBfa1.jpg?r=79b'},
                {link: 'https://www.youtube.com/watch?v=zz37nGym3OQ', img: 'https://occ-0-2484-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABfefvd7deZIgLAsSWhY1hkaXLmautO8OZ8ueDk1Ot44VrSqY8s0bNFJJK_ti4P4bnuxmE40YaTD81nx4BmhMnQtW5FEUp1QpmoEs3fd0OAUiy21J25f5AETDHK0Hh9KZLdyi9y-bXfjlEJ5L5QluUKuDZayFJ5N2DXmuMrKtMGd3BPRKPZ6YjwoZhPx4_rsIsN_0Lk7Ueyy9zgU_1EKyNDrUiiiqzzLxzXT-YcqRu_WpG1Ge__T31es_Ji79QSSv_Vnl1zMHwh9Kesu-f7ZOwaxRvbOcGYp6kbo-n6qB3J1QgZ0hiruAlhLaFTHy.jpg?r=b9d'},
            ]
        },
        {
          title: 'Animations',
          class: 'left',
          items: [
            {link:'https://www.youtube.com/watch?v=CRTIrK3Kku8',img:'https://occ-0-3662-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABdzwzlCOIvQKcEFJnQOuS3LvB-OMRgzvrnPjSfujC5KXU7ldNs6PZgsacbr2eAe8nV4XLSHjP6PZJAYJey2LDoR00bviEKJxkJyiqUO0EGOroED7vvOOGAAyrRYMKfUGvx8W.jpg?r=883'},
            {link: 'https://www.youtube.com/watch?v=ftbjh-3OsuA', img: 'https://occ-0-3662-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABSDuHEu9Z5zfMtGboLQeGKacBCxmHE7nTZtywl5ykyYzFHmbDJGf5PeuQkd7HEZKRwJ_FkD3WoMOl_znwk6XDI-RNRtnMeM2uOyQq9Os0GjlkVSHXGLxlxitNTcRAk7IS2k56yDbgvCmgyL_QcTD8vpuXTdkRiW5d85TiVpdsaHLjwsPj8rY1kMpK6JNVfMCi2FAkPPIQ_4-wEtY4dFRGyfzIZAmRwZXZqLIsjrWdx0eckuDuc4nIKHoQraje_69YyYUSUWBKGFpaJOvmRKNR3ctCwnmhaj6GanbmtDZPrZi3aVjkWxG2h74EOR7DDmnXH-Vm80PP0D2BGI81D0L-totFA.jpg?r=a36'},
            {link: 'https://www.youtube.com/watch?v=MxaDJidGskc', img: 'https://occ-0-3662-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABTDah57a073rTfIJWXdDzjwA1WzT8Grdkc51yezvVKvRVO8HzBQhtuwX5RM2-TTRbnOJvm4Ks4RyxV-dSUtHLqTzZXt2zN-Q6n0.jpg?r=372'},
            {link: 'https://www.youtube.com/watch?v=6h8Zlf-xWxU', img: 'https://occ-0-3662-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABY0Ymw-_nToK5Wtl0O8kjoo9xuaiBtVvLHY06yIhd3QGIOiXInMocIPH7oRhD9zsCgW_q_dK1Xv19lzdvD7xEQNVil75-UntkTA.jpg?r=a1d'},
            {link: 'https://www.youtube.com/watch?v=wMRKR5-Ac7w', img: 'https://occ-0-3662-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABXFa0zNDeoiwByV4VHSPZFDeW05iO85I-iamNNO9fcuVz6Q2MbI1fppIqwFgTtaFeDsoxRw-67suC4VMaMAomx7chqgxH-rz5pQ.jpg?r=e55'},
            {link: 'https://www.youtube.com/watch?v=MYy7oGQiSqI', img: 'https://occ-0-3662-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABZS3AP64J4immWPo4qapDB_xFrMvNdBEiLW-1fc99mdQ36iOq0t9uxCehFenm9nx7E6z2KWP8EU9cq0BHK_l_F_7YDP_3N_QnrG8EJR8uEo9ADSqC2qFLP1hov1ytT_b29Gw.jpg?r=7f6'},
            {link: 'https://www.youtube.com/watch?v=-hlMFv7HjLU', img: 'https://occ-0-3662-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABZQqdlivoNd4qTM_b_y4d7r61BophOTKJxnBR9AUT2yve21VKFyhKEmqK7FskDIFye0OMidH8PptYp0JkM6gn2tToIbmNEtGNBHJsW123wW6tqEILdsXFZhhQ8MlTXl7_IoZ.jpg?r=e6d'},
            {link: 'https://www.youtube.com/watch?v=QqDDuVe9dw8', img: 'https://occ-0-3662-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABf2HmdablnvZIns8IK6FydAjVyxSzQAW8buMSDiml9AZz1gK_wVgY5A1qtd-v2vhRiJo_KD5xaES45V6ef-MlkcfKCWOumJmH8ZRMmg2Z6xbD_RufcpiO-8Tg0ngNl4dtHYI.jpg?r=0d0'},
            {link: 'https://www.youtube.com/watch?v=kN3LK8ChWdM', img: 'https://occ-0-3662-3663.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABcjCmBspUPZEbP0niIKQV2Men9LKl0DqbtDEG1lGZNQdeGWoviWFlv28D5L7xklirrlm4X-rDs3oNXxo3w54T-dxThNkw-r9qrI.jpg?r=5f3'},
          ]
        }
    ]
    return (
        <div className="shows-page">
            <Navbar/>
            <div className="shows-content">
                <h1><b>TV Shows</b></h1>
                <p>These days, the small screen has some very big things to offer. From <br /> sitcoms to dramas to travel and talk shows, these are all the best <br /> programs on TV.  </p>
            </div>
                <div>
  {showRows.map((row, index) => (
    <div key={index} className="netflix-section">
      <h2 className="netflix-head">{row.title}</h2>
      <div className="netflix-scroll-container">
        <div className="netflix-scroll-track">
          {row.items.concat(row.items).map((item, i) => (
            <div key={i} className="netflix-card">
              <Link to={item.link} target="_blank" rel="noopener noreferrer">
                <img
                  src={item.img}
                  alt={`Show ${i + 1}`}
                  className="netflix-img"
                  loading="lazy"
                />
                <div className="netflix-overlay">
                  <span>▶ Play</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  ))}
</div>

            <Footer />
        </div>
    )
}

export default Shows
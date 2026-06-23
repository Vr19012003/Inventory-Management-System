import os
import urllib.request

screens = [
    {
        "title": "Dashboard Overview",
        "htmlUrl": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NGQzY2E1YWY3Y2YwNzc5YmI1NGEwMWFhZmRjEgsSBxD6jcXBrg0YAZIBJAoKcHJvamVjdF9pZBIWQhQxNDAyMTc5MDU4OTg4Njg1MzI1Ng&filename=&opi=89354086",
        "imgUrl": "https://lh3.googleusercontent.com/aida/AP1WRLuXN9iriKOu5wqllUVYkM4Jo1HtjmLT2Ue5IRNJg7buja4MmTW89-WVxDndyVoEPe5wyJ18ZfYJ8gsvpv-XyVl2Gi0zFhmeBX9jkpEMEYJmi93oCVVCvMVp1gO--VjK4J3l3e5h9aqy32lncggCTw8OZuVJ6h7AgoSGMIk84Cvrh-Pb78Ktj02_J68aw-8O7qa67GyXoDcNe6rBoOTLH9MDmCIzwYPDHYs1PBll-_t4vXgxwtpOzhxXH0A"
    },
    {
        "title": "Create New Order",
        "htmlUrl": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NGQzY2E4ZTNlMmEwNzc5YmI1NGEwMWFhZmRjEgsSBxD6jcXBrg0YAZIBJAoKcHJvamVjdF9pZBIWQhQxNDAyMTc5MDU4OTg4Njg1MzI1Ng&filename=&opi=89354086",
        "imgUrl": "https://lh3.googleusercontent.com/aida/AP1WRLvVQXepSteE-nTLSt1FO3FDBdS6vMAa2C0eqBClWCHi2Zox6QiiqjE73M6Ud8mMH0dKz2C7zYtLAFePvTemUG0qjbSsQraZDWMtNoojdA3GB6-taTDCMRjUm7TxWapiHRy_6Z4RSEENpZjXRhBxJPQkk1y7MrxhKdvZBm5KrdEnyJqNIoK_eoCrQH_gzXza3mx_eQrkn4LV2CzlmcPfsfP37AMuh33wmBg1Emmmb2kztJrYsotb9W-sPByv"
    },
    {
        "title": "Orders List",
        "htmlUrl": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NGQzY2EzYzM3OTYwMzgzOWM4ZjI2MzJiYmZlEgsSBxD6jcXBrg0YAZIBJAoKcHJvamVjdF9pZBIWQhQxNDAyMTc5MDU4OTg4Njg1MzI1Ng&filename=&opi=89354086",
        "imgUrl": "https://lh3.googleusercontent.com/aida/AP1WRLt47pMKFWhNEUCteMwm8tH_4-RfAX0vWDTAsRXXLvdxHHFDoJmJnr6o6w85z3SJ_X-ql-NmnbPkIK-LjcT4H76iwa2Rrs_QdvlCskAmtVPN6DLWV4ZR16LoM_83co_jEjQquPPaBxzbfQKjHBPnldp8qwUunX8o69QTi3K8ePQMHBnRVmxictq0D2lpYnXdWBpIKnEVhskpBpH0_5PPEV524hona4c42isD3_C35TvyNic_p4g9CuQiGRd4"
    },
    {
        "title": "Customer Directory",
        "htmlUrl": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NGQzY2E3OGE5YzAwMzc0YTQxMDExMjVkYmU2EgsSBxD6jcXBrg0YAZIBJAoKcHJvamVjdF9pZBIWQhQxNDAyMTc5MDU4OTg4Njg1MzI1Ng&filename=&opi=89354086",
        "imgUrl": "https://lh3.googleusercontent.com/aida/AP1WRLtnDElNZql5XvRWwqwULS-kd7iFg5M7c2a5kRB8aFUo7sUGreIse2Namrq7izG7SAjfEo1r48eDhIErH8r3YC7KOWTz6isE1U5Rn74yK0z4CSzelu3L3ZfjSWbxcn3BzDgK5ID8PhaUH-fsuIejkTOd1EGWQYhaje9RrcsPUrvlEFe1dpAsju-5N3-_NkYTJwKHn2Km1YHGl9skLvM7ak2Hh234pRBdC1Xj_T24K7QEBxPM_t2m-xUXvmbY"
    },
    {
        "title": "Products Inventory",
        "htmlUrl": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NGQzY2E4M2Q1OWYwMWE2MjgwYTI1MzM4MmE1EgsSBxD6jcXBrg0YAZIBJAoKcHJvamVjdF9pZBIWQhQxNDAyMTc5MDU4OTg4Njg1MzI1Ng&filename=&opi=89354086",
        "imgUrl": "https://lh3.googleusercontent.com/aida/AP1WRLtG-2sc_7lDcd79Jla_b7gnO8omcmVrh0cFiIFLCN0Fh_xusZfwZzWOIcjC_GqAt607XPyRHzkdHahRsBQvPkF3Hv4oVqR_S5dWUys6muKrXCMX1Wg_5ckJxd3B_H-VAjz9NMuS6h3EW5TbO4DIRAlv0cpgszGTFyuTZUBDnaCKKFtFFmCteEfJ69XX2tFxfKFCio1FmUyBcoQN-gwwfj14NanyDn3pjcbh1dzDouV5okbuuuokRkWIB3L1"
    },
    {
        "title": "Order Details",
        "htmlUrl": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NGQzY2E0OGYzYmEwMmE5YTdhMGQ5MzVhM2Q3EgsSBxD6jcXBrg0YAZIBJAoKcHJvamVjdF9pZBIWQhQxNDAyMTc5MDU4OTg4Njg1MzI1Ng&filename=&opi=89354086",
        "imgUrl": "https://lh3.googleusercontent.com/aida/AP1WRLvnO_vbhD_kYSsD0nFYJrPDllqnG73JJfrjgNA1EDFhPSw0wALaJbWOPWN7dtCJIsG0RldGWj1utCJSJX6WMj2zFUzLIjmdYLdYOJbhaEiAqv4jkcF53Q35NCYanXUMZ1JhkdwCbIi2866a9OKodAkM9QUn7PeC3_cyoTC67BcJY4ukOfzBGA1RTnntAnJUBTd9JRhQuXVbf76cCItlVSYGv_PIE3qRLB2KjYM6Auk8IC3w426LxYkgnboH"
    },
    {
        "title": "Login",
        "htmlUrl": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NGQzY2E5YzAxZDEwMzgzOWM4ZjI2MzJiYmZlEgsSBxD6jcXBrg0YAZIBJAoKcHJvamVjdF9pZBIWQhQxNDAyMTc5MDU4OTg4Njg1MzI1Ng&filename=&opi=89354086",
        "imgUrl": "https://lh3.googleusercontent.com/aida/AP1WRLsbzyM4ygmawp0DRR9MzEGXQdFK-xpICmW6WOJbHHLNfiftHJHAgPFLgPMqbz3PVTuDN-aAgl-5YFhhggRHqlUffMwo8V6kzM7AOtP_Gbn70KYwaci8UUZ5-o6NhDLmY5HhSFVdC0tzhqYvamrcMdb_KQSgIXssmwUht9-FCU5UvhJf1zwrF0REjTygIPp4m31S9XCkp0tnL8HNX4warrs_72FNelEpCUKIcDP9NkAOADOlF4XgZ28qbZKr"
    },
    {
        "title": "Sign Up",
        "htmlUrl": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzAwMDY1NGQzY2E2YmUxMzMwOTI1ZDRlZDc2MWU5NTgxEgsSBxD6jcXBrg0YAZIBJAoKcHJvamVjdF9pZBIWQhQxNDAyMTc5MDU4OTg4Njg1MzI1Ng&filename=&opi=89354086",
        "imgUrl": "https://lh3.googleusercontent.com/aida/AP1WRLvWjuuM-8j4mvlZAgpWSvPxzVw6CYBEWT3Hj9Ztsgo8-LHatV8tqpRZxYHgqiQheW-NoxhqGVkmjx0OOjJ53aUInrMHEuoryFaaO6RUPhgAjOaoQ7nLMNcWhIxWtD4K-nHRW1Vg2HWGWJb4BNOoUg-I-0nm7c0nhc9QgRuyxCkJtkvn5MvWxaqrADtlna5BEePSA4a91Tp3ydFjiK2k9x8LPIZszgtVUcxn4Pm5_PbeF0xEPEQsTRhTRJMP"
    },
    {
        "title": "Sign In (Mobile)",
        "htmlUrl": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzA4NzRjMGFhNGI5YzQ1OTU4MWVmMWU5YWY3ZTRhMWQzEgsSBxD6jcXBrg0YAZIBJAoKcHJvamVjdF9pZBIWQhQxNDAyMTc5MDU4OTg4Njg1MzI1Ng&filename=&opi=89354086",
        "imgUrl": "https://lh3.googleusercontent.com/aida/AP1WRLuKK0CcdzMGYfjaW1_9UDl6TBzCoQARkuzkREDTT_MavjMqqhC2-3C0_j-Ty8qXTdFU1-zs2ZcTf-iRWmaI6jBy3w0nhWawlmTmBW362ZDGbIly_kOsT5AFnN2QIQtiu9YsXoKz9UDry3LJm8HcJcBLSCuxs2EZ0SGrJpUeQE6wQupBssC6TqyJcRCJAUlwV4E8cfKvDAKVJ-7_LETFdgrUVpmxq_JS9edSNZ2g8xuzX9FsWF0AR2H9Ziyd"
    },
    {
        "title": "Landing Page",
        "htmlUrl": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzEwYTM1MTAzN2I4MDQwZGQ4ZGYzNTVlMWQzN2RkYTMzEgsSBxD6jcXBrg0YAZIBJAoKcHJvamVjdF9pZBIWQhQxNDAyMTc5MDU4OTg4Njg1MzI1Ng&filename=&opi=89354086",
        "imgUrl": "https://lh3.googleusercontent.com/aida/AP1WRLtPncAmm-Fj8KbCF3TtvrSFg466W264I2s_EoKb-aVlM4BXFA_eInsslLkZT8YaoVBVrLPLF_NkOOtgS9T-xtJ3yLCWrnx_4JlhauOHPE4gaHF7KWAMggiNEoes5iUq4eJmAO6bg1dgULskdz4ECO-0cPBvF-MByZeqvKmG8Cp4BzccACoV3lyEKfQeBmU7S7CZbj2NpmVE-JHQ3MRZ-_qApqesVBGHEUzvJN5tAENwKqNKthGuaarxo8A3"
    },
    {
        "title": "Sign Up (Mobile)",
        "htmlUrl": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2YzYmJjNmZkNWE3YzQ4YWM5NDQxZWM4ODEyZjNmYjA2EgsSBxD6jcXBrg0YAZIBJAoKcHJvamVjdF9pZBIWQhQxNDAyMTc5MDU4OTg4Njg1MzI1Ng&filename=&opi=89354086",
        "imgUrl": "https://lh3.googleusercontent.com/aida/AP1WRLumkhLjo_0ScwPTWATjMXbYPN4gt0_k-aBmj4ulHsnqg1ddfyuMV08bQUYTvTSJOtI4iJD_21yccMCDIRrgGMMMVCqrA8_2_Ie9uLMa4aW29cznppAKh-whVj_IZmvpqErLlpo9DsJpOpaku6Arhq-9g_WthL0UgrXGAqLzXE6RspvetYB-yHcTm2pHVfdBAwsE-lyeQ1JtjVmHNLJ6pvoOcax-XnYZBB58BsF60lS32VsLVZNeNZDxwHo"
    },
    {
        "title": "Sign In (Terra)",
        "htmlUrl": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzgxYTczMjc2MjRkZjRhOGY5NmI2MDcxNGM1Y2NlODY2EgsSBxD6jcXBrg0YAZIBJAoKcHJvamVjdF9pZBIWQhQxNDAyMTc5MDU4OTg4Njg1MzI1Ng&filename=&opi=89354086",
        "imgUrl": "https://lh3.googleusercontent.com/aida/AP1WRLtLDhscv31Cv7W1LZTQd4mw8iBy8O4BgxMGpnexVw1taJCa2x0RMrn8eMTkQo7hak-74dEps33-dnR-o4OX-bAJl_NEg2vyGcWYQtYLvE_IgYbys0siWOSHVvn2WEgPj3o1QRsXVmMK0hdRF19WgpwZGD74FrhL7AGVTH8u_vapEnSNzmXuUmLlO9g73aAgylhFEVv8mmF2d92isDjOJ6z--FeplSOuwAMxW-Aq9cUO4J4WfV8Vn747XbY"
    },
    {
        "title": "Landing Page (Terra)",
        "htmlUrl": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2Y1N2VhMzdjMzZiZDQ0NDRiZDg2OTUwZDliYjQyZTNhEgsSBxD6jcXBrg0YAZIBJAoKcHJvamVjdF9pZBIWQhQxNDAyMTc5MDU4OTg4Njg1MzI1Ng&filename=&opi=89354086",
        "imgUrl": "https://lh3.googleusercontent.com/aida/AP1WRLujVFyX2vhY1QWajJsIeCEyrpBqQFK7ZI1249e-8g8BR1qwYnD3eXfWA1binIv_it_RO1JXFgXx2flWjQTp-HtNZyTO2PcGYQIRTQym6jWjv4GizUKJLcdRlC98p8XzqZX0hB2zJVc6ZbSjGmapr8qWq9Z6J25sPeiNsmuMQgKKSPBUYrgUeKODLEiOnoQPUdPga_X6Qud6GNNLniYwOwc1fvFCNwkSHQTATMaexV18ONfENn4ivCVPFdVy"
    },
    {
        "title": "Sign Up (Terra)",
        "htmlUrl": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzE4MzI1ZGZmN2ZjZjQ3MDQ4ODkzMWY1NWJhZTM3YTNmEgsSBxD6jcXBrg0YAZIBJAoKcHJvamVjdF9pZBIWQhQxNDAyMTc5MDU4OTg4Njg1MzI1Ng&filename=&opi=89354086",
        "imgUrl": "https://lh3.googleusercontent.com/aida/AP1WRLuND0FqQeUXTUTw0cxeaGdEoyE_B0KcjMDqbFdLUC1NMF3omT4CXx5ly3ZdRZGYAaCjqPh_HFsNgFHynKVDhDuOv1QT16PsRMyrz_6FGueU_M9bAOfbw-ihDcYfqoNnsUdiNSIKF-LZWN-7I9MB5HHIC_V-tudRZ2eK_AEb2ucsBNxzsIBk5T8U90Ha5R4mfPkkZmUiBIrYSWQYqWKe8oKMCeDhqyZKQaNwY7apwYZzb3N198oOZiOg4WU"
    }
]

os.makedirs('stitch_ui', exist_ok=True)

for screen in screens:
    title = screen["title"].replace(" ", "_").replace("(", "").replace(")", "").lower()
    html_path = os.path.join('stitch_ui', f'{title}.html')
    img_path = os.path.join('stitch_ui', f'{title}.png')
    
    print(f'Downloading {title} HTML...')
    urllib.request.urlretrieve(screen["htmlUrl"], html_path)
    
    print(f'Downloading {title} Image...')
    urllib.request.urlretrieve(screen["imgUrl"], img_path)

print('Download complete.')

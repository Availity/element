import{j as p}from"./iframe-CjYVgOKQ.js";import{P as e}from"./index-DTPHDVuh.js";import{T as o}from"./index-BJn3C7fJ.js";import{S as n}from"./index-xan-Fk2j.js";import{Q as d}from"./suspense-D_HkyHV4.js";import{S as m,u as h,a as S}from"./Spaces-D2P9gzR5.js";import{Q as y}from"./queryClient-DdKP6qqb.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-VseMKZWB.js";import"./useTheme-DEUnZF1R.js";import"./styled-1ZXil9aj.js";import"./memoTheme-DXDbR1Ob.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Typography-BAZEBjqZ.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-DZWtj9Ce.js";import"./Grid-DHiHyyxl.js";import"./isMuiElement-CeT7eBh4.js";import"./styled-E0bSmdYt.js";import"./Stack-ANgzKhd0.js";import"./Container-CW8dvNop.js";import"./Img-BxtKI9_l.js";import"./toPropertyKey-DCwh5dYN.js";import"./index-BenXQbm5.js";import"./index-CjjaFTkK.js";import"./___vite-browser-external_commonjs-proxy-D1m3cdm1.js";import"./index-CY8VLdQ2.js";import"./index-BAQ_Xtpr.js";import"./index-CZwQdxRP.js";import"./IconButton-CFogPSUv.js";import"./ButtonBase-Ir5SGJsO.js";import"./useTimeout-jLKso5Bg.js";import"./TransitionGroupContext-DsUR_LNg.js";import"./useForkRef-D9KCI3Zz.js";import"./useEventCallback-DacZV53I.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BWOMZEOb.js";import"./Tooltip-CUqNkbjo.js";import"./useSlot-CniDgRfQ.js";import"./mergeSlotProps-wAEdJYg4.js";import"./useControlled-BOyp7n4s.js";import"./getReactElementRef-BwOAlnri.js";import"./Portal-DwzLTAwH.js";import"./utils-VSzR6mJa.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-By21_Xj5.js";import"./Button-Bvrql1s5.js";import"./index-BWfOziND.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-CU-JQjQx.js";import"./index-DC5x75-Q.js";import"./Alert-DQaHDekQ.js";import"./createSvgIcon-COjD8Sl0.js";import"./Close-DaYXoail.js";import"./AlertTitle-Alf_U0Mh.js";import"./Dialog-CWnKKroY.js";import"./DialogContext-XOz8k7c0.js";import"./Modal-CLlrglUS.js";import"./getActiveElement-CvEHRBc8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-CJnYk4As.js";import"./Fade-nNkK7IyM.js";import"./DialogTitle-B9F_17fF.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./DialogActions-CHXNjtUo.js";import"./DialogContent-Bl5HyH7p.js";import"./DialogContentText-CVeHn2oO.js";import"./index-MVgG_W0q.js";import"./index-CddEwie0.js";import"./LinearProgress--wKuedxg.js";const zp={title:"Components/Spaces/Spaces",component:m,tags:["autodocs"]},l=new y,t=({spaceId:r})=>{const s=S(r)?.find(c=>c.configurationId===r);return p.jsx("div",{children:p.jsx("span",{id:`space-for-${r}`,children:s?`Space ${s?.configurationId} is in provider`:`Space ${r} is not in provider`})})},u=({children:r})=>{const{loading:a}=h();return a?p.jsx("span",{children:"loading..."}):p.jsx("div",{children:r})},i={render:r=>p.jsx(d,{client:l,children:p.jsx(m,{...r,children:p.jsx(u,{children:p.jsxs(n,{spacing:2,children:[p.jsxs(e,{children:[p.jsx(o,{children:"Space 1 was passed in the props."}),p.jsx(t,{spaceId:"1"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 2 was fetched from the api via the spaceId passed in the props."}),p.jsx(t,{spaceId:"2"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 3 was not returned."}),p.jsx(t,{spaceId:"3"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 11 was fetched from the api via the payerId passed in the props."}),p.jsx(t,{spaceId:"11"})]})]})})})}),args:{spaces:[{id:"1",configurationId:"1",type:"space",name:"Space 1"}],spaceIds:["2"],payerIds:["a"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: (args: SpacesProps) => {
    return <QueryClientProvider client={queryClient}>
        <Spaces {...args}>
          <SpaceContainer>
            <Stack spacing={2}>
              <Paper>
                <Typography>Space 1 was passed in the props.</Typography>
                <SpaceComponent spaceId="1" />
              </Paper>
              <Paper>
                <Typography>Space 2 was fetched from the api via the spaceId passed in the props.</Typography>
                <SpaceComponent spaceId="2" />
              </Paper>
              <Paper>
                <Typography>Space 3 was not returned.</Typography>
                <SpaceComponent spaceId="3" />
              </Paper>
              <Paper>
                <Typography>Space 11 was fetched from the api via the payerId passed in the props.</Typography>
                <SpaceComponent spaceId="11" />
              </Paper>
            </Stack>
          </SpaceContainer>
        </Spaces>
      </QueryClientProvider>;
  },
  args: {
    spaces: [{
      id: '1',
      configurationId: '1',
      type: 'space',
      name: 'Space 1'
    }],
    spaceIds: ['2'],
    payerIds: ['a']
  }
}`,...i.parameters?.docs?.source}}};const Ap=["_Spaces"];export{i as _Spaces,Ap as __namedExportsOrder,zp as default};

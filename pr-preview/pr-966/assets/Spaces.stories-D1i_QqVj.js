import{j as p}from"./iframe-SJQ6Y9Dh.js";import{P as e}from"./index-CIiV7ups.js";import{T as o}from"./index-D7XTPNLn.js";import{S as n}from"./index-rKZfAc4l.js";import{Q as d}from"./suspense-DI0GnLi5.js";import{S as m,u as h,a as S}from"./Spaces-CKPzqbZR.js";import{Q as y}from"./queryClient-IYQvl6k5.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-HZfeyB_d.js";import"./useTheme-B4s9SW2M.js";import"./styled-B0GV7rzD.js";import"./memoTheme-CoBKQtLZ.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Typography-BxRv51-4.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-DjH9n2oW.js";import"./Grid-B20-p7Ho.js";import"./isMuiElement-DYehtzUv.js";import"./styled-Dwmav77D.js";import"./Stack-CAeT3NaX.js";import"./Container-CdeZXidD.js";import"./Img-Dp7tg12-.js";import"./toPropertyKey-DCwh5dYN.js";import"./index-CtzlxxUk.js";import"./index-n5iAjpvj.js";import"./___vite-browser-external_commonjs-proxy-B52aszlE.js";import"./index-CY8VLdQ2.js";import"./index-ChyTDfx1.js";import"./index-BGTSn0nv.js";import"./IconButton-XDYe2lcj.js";import"./ButtonBase-CQDtJEfj.js";import"./useTimeout-CZ4mTec5.js";import"./TransitionGroupContext-C9oUDMrP.js";import"./useForkRef-Ddmm4oue.js";import"./useEventCallback-B3NVY_QE.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-D_I6sBxJ.js";import"./Tooltip-aVg46L90.js";import"./useSlot-BlnQAdvn.js";import"./mergeSlotProps-Cr_Nm17I.js";import"./useControlled-Dkd2B2B9.js";import"./getReactElementRef-BailgHSH.js";import"./Portal-B2qG-P6_.js";import"./utils-g4Wolpao.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BkJxzfK_.js";import"./Button-BoJOtpds.js";import"./index-B2OizG19.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-9_xZ9h0C.js";import"./index-BCa1oR5S.js";import"./Alert-B1E0yFMO.js";import"./createSvgIcon-DpK9xm01.js";import"./Close-CVoMaMQ3.js";import"./AlertTitle-CrJ2mjx1.js";import"./Dialog-CATzv_UW.js";import"./DialogContext-Cboir6Yf.js";import"./Modal-Ctj-234A.js";import"./getActiveElement-CvEHRBc8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-Bx7vb7FH.js";import"./Fade-DwNNF2Gi.js";import"./DialogTitle-1fbdVX8u.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./DialogActions-Bunqlyzo.js";import"./DialogContent-ffpnn86X.js";import"./DialogContentText-B7-2VRgl.js";import"./index-MVgG_W0q.js";import"./index-BHzWDCOO.js";import"./LinearProgress-TVQqcllZ.js";const zp={title:"Components/Spaces/Spaces",component:m,tags:["autodocs"]},l=new y,t=({spaceId:r})=>{const s=S(r)?.find(c=>c.configurationId===r);return p.jsx("div",{children:p.jsx("span",{id:`space-for-${r}`,children:s?`Space ${s?.configurationId} is in provider`:`Space ${r} is not in provider`})})},u=({children:r})=>{const{loading:a}=h();return a?p.jsx("span",{children:"loading..."}):p.jsx("div",{children:r})},i={render:r=>p.jsx(d,{client:l,children:p.jsx(m,{...r,children:p.jsx(u,{children:p.jsxs(n,{spacing:2,children:[p.jsxs(e,{children:[p.jsx(o,{children:"Space 1 was passed in the props."}),p.jsx(t,{spaceId:"1"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 2 was fetched from the api via the spaceId passed in the props."}),p.jsx(t,{spaceId:"2"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 3 was not returned."}),p.jsx(t,{spaceId:"3"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 11 was fetched from the api via the payerId passed in the props."}),p.jsx(t,{spaceId:"11"})]})]})})})}),args:{spaces:[{id:"1",configurationId:"1",type:"space",name:"Space 1"}],spaceIds:["2"],payerIds:["a"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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

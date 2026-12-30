import{j as p}from"./iframe-_V_tPNbu.js";import{P as e}from"./index-BIfpKuHF.js";import{T as o}from"./index-CFYeYpbK.js";import{S as n}from"./index-CXnbNapK.js";import{Q as d}from"./suspense-D7dDXZ0h.js";import{S as m,u as h,a as S}from"./Spaces-DSjkrOD3.js";import{Q as y}from"./queryClient-BI7xUBvJ.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-CnaATFIE.js";import"./useTheme-CQICXBr8.js";import"./styled-BH-daXV_.js";import"./memoTheme-CsHmMPUE.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Typography-CYtYx1x6.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-CagGKdFO.js";import"./Grid-mEkKdiO4.js";import"./isMuiElement-BPOjIxBP.js";import"./styled-C-pQrIdW.js";import"./Stack-DCZjGrgH.js";import"./Container-Bxcd6BfG.js";import"./Img-0ycM9HQf.js";import"./toPropertyKey-DCwh5dYN.js";import"./index-CqY_srnR.js";import"./index-BQWpFByb.js";import"./___vite-browser-external_commonjs-proxy-BxA17uP2.js";import"./index-CY8VLdQ2.js";import"./index-DTwKI1bF.js";import"./index-Dc02vfgU.js";import"./IconButton-fLRJFJQt.js";import"./ButtonBase-CVpEpMG8.js";import"./useTimeout-DYSSCi7u.js";import"./TransitionGroupContext-fJVsnzoj.js";import"./useForkRef-DXb_IRe8.js";import"./useEventCallback-CtuUkkIn.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-Ws0NZtD9.js";import"./Tooltip-CvZjbELS.js";import"./useSlot-B6UVnGSk.js";import"./mergeSlotProps-BfGnA3L-.js";import"./useControlled-y3onKYkc.js";import"./getReactElementRef-BWC7vJWY.js";import"./Portal-BMA4MY9e.js";import"./utils-C1fWSyf-.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BfaVqLJV.js";import"./Button-2sGgSvHd.js";import"./index-68H6Ox86.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-y-AU92L8.js";import"./index-BZi_tREQ.js";import"./Alert-Dg_R_eTZ.js";import"./createSvgIcon-C6pKBq18.js";import"./Close-CtQ6fw8m.js";import"./AlertTitle-PdN-k_i7.js";import"./Dialog-CMM-x7pb.js";import"./DialogContext-CGkHepKm.js";import"./Modal-ripFwBpw.js";import"./getActiveElement-CvEHRBc8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-ChCntnQY.js";import"./Fade-SEoU5HN8.js";import"./DialogTitle-BghgHjug.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./DialogActions-BuFs2v-z.js";import"./DialogContent-DJr11rSd.js";import"./DialogContentText-DArC1Ld-.js";import"./index-MVgG_W0q.js";import"./index-BuMEcLt6.js";import"./LinearProgress-D307sxMZ.js";const zp={title:"Components/Spaces/Spaces",component:m,tags:["autodocs"]},l=new y,t=({spaceId:r})=>{const s=S(r)?.find(c=>c.configurationId===r);return p.jsx("div",{children:p.jsx("span",{id:`space-for-${r}`,children:s?`Space ${s?.configurationId} is in provider`:`Space ${r} is not in provider`})})},u=({children:r})=>{const{loading:a}=h();return a?p.jsx("span",{children:"loading..."}):p.jsx("div",{children:r})},i={render:r=>p.jsx(d,{client:l,children:p.jsx(m,{...r,children:p.jsx(u,{children:p.jsxs(n,{spacing:2,children:[p.jsxs(e,{children:[p.jsx(o,{children:"Space 1 was passed in the props."}),p.jsx(t,{spaceId:"1"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 2 was fetched from the api via the spaceId passed in the props."}),p.jsx(t,{spaceId:"2"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 3 was not returned."}),p.jsx(t,{spaceId:"3"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 11 was fetched from the api via the payerId passed in the props."}),p.jsx(t,{spaceId:"11"})]})]})})})}),args:{spaces:[{id:"1",configurationId:"1",type:"space",name:"Space 1"}],spaceIds:["2"],payerIds:["a"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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

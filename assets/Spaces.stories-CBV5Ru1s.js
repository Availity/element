import{j as p}from"./iframe-DPIDBWck.js";import{P as e}from"./index-2fdj7Jec.js";import{T as o}from"./index-CxnRf0hl.js";import{S as n}from"./index-CpPYvARE.js";import{Q as d}from"./suspense-Dz2817jD.js";import{S as m,u as h,a as S}from"./Spaces-B1OOPQ_E.js";import{Q as y}from"./queryClient-MI1-RJO8.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-DItThqQR.js";import"./useTheme-BOBtT2jy.js";import"./styled-CdpRYkrV.js";import"./memoTheme-DBsPLnub.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Typography-Cf-IzA9C.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-C-laOXss.js";import"./Grid-H3BbQIAa.js";import"./isMuiElement-DmQ9ksBX.js";import"./styled-CFcWM8GC.js";import"./Stack-CGeqqk3E.js";import"./Container-CKDHRnu-.js";import"./Img-Cc3PIlGD.js";import"./toPropertyKey-DCwh5dYN.js";import"./index-y6YzfKuP.js";import"./index-DI44QaaG.js";import"./___vite-browser-external_commonjs-proxy-DQ2ClMai.js";import"./index-CY8VLdQ2.js";import"./index-CbWoc3O0.js";import"./index-CNxBg9jV.js";import"./IconButton-Cb32zzHX.js";import"./ButtonBase-CNUxOkgm.js";import"./useTimeout-Ce_hDtSe.js";import"./TransitionGroupContext-sGITzTat.js";import"./useForkRef-CjOgD4uQ.js";import"./useEventCallback-Cvcn2nIi.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BUxW8qxJ.js";import"./Tooltip-DJPXIvPn.js";import"./useSlot-BZY-O9bF.js";import"./mergeSlotProps-ClqQSdZP.js";import"./useControlled-bGz3rx1x.js";import"./getReactElementRef-Bu5ztPH_.js";import"./Portal-BnIuM8fI.js";import"./utils-BfQMhbrI.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BxoN6Ngi.js";import"./Button-C0W4qkW3.js";import"./index-DTOgLFp5.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Ba4eDOO_.js";import"./index-DCgVg5en.js";import"./Alert-Biv4yd78.js";import"./createSvgIcon-DmMIJ1cz.js";import"./Close-zRE-eBJv.js";import"./AlertTitle-m80r1b8m.js";import"./Dialog-gZQ5rkD_.js";import"./DialogContext-BxG4kOg3.js";import"./Modal-BLm5jJSA.js";import"./getActiveElement-CvEHRBc8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-d2KdaIXW.js";import"./Fade-DSnDEZAS.js";import"./DialogTitle-BefTufRn.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./DialogActions-C3EzcUYi.js";import"./DialogContent-DJbad11E.js";import"./DialogContentText-B9N-XVTF.js";import"./index-MVgG_W0q.js";import"./index-BehYEAkw.js";import"./LinearProgress-CTeeIn7T.js";const zp={title:"Components/Spaces/Spaces",component:m,tags:["autodocs"]},l=new y,t=({spaceId:r})=>{const s=S(r)?.find(c=>c.configurationId===r);return p.jsx("div",{children:p.jsx("span",{id:`space-for-${r}`,children:s?`Space ${s?.configurationId} is in provider`:`Space ${r} is not in provider`})})},u=({children:r})=>{const{loading:a}=h();return a?p.jsx("span",{children:"loading..."}):p.jsx("div",{children:r})},i={render:r=>p.jsx(d,{client:l,children:p.jsx(m,{...r,children:p.jsx(u,{children:p.jsxs(n,{spacing:2,children:[p.jsxs(e,{children:[p.jsx(o,{children:"Space 1 was passed in the props."}),p.jsx(t,{spaceId:"1"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 2 was fetched from the api via the spaceId passed in the props."}),p.jsx(t,{spaceId:"2"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 3 was not returned."}),p.jsx(t,{spaceId:"3"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 11 was fetched from the api via the payerId passed in the props."}),p.jsx(t,{spaceId:"11"})]})]})})})}),args:{spaces:[{id:"1",configurationId:"1",type:"space",name:"Space 1"}],spaceIds:["2"],payerIds:["a"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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

import{j as p}from"./iframe-BIOp2dsK.js";import{P as e}from"./index-ByDZf2qv.js";import{T as o}from"./index-DC_NQxqk.js";import{S as n}from"./index-CB8Tq9H5.js";import{Q as d}from"./suspense-CtZIYZQ6.js";import{S as m,u as h,a as S}from"./Spaces-DHDcWeMH.js";import{Q as y}from"./queryClient-DHL2MEYZ.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-Bq4nlleA.js";import"./useTheme-aLpOF3G1.js";import"./styled-bIfWbF-p.js";import"./memoTheme-CIUgEW7X.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Typography-VWOwYhPD.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-DeNope5w.js";import"./Grid-wlyrueWT.js";import"./isMuiElement-B1dJuP25.js";import"./styled-BctHn2Gd.js";import"./Stack-yBBiVX6L.js";import"./Container-CsR7zARQ.js";import"./Img-B_M1Djsj.js";import"./toPropertyKey-DCwh5dYN.js";import"./index-BmODjGJw.js";import"./index-KakESUTr.js";import"./___vite-browser-external_commonjs-proxy-5dlLOo1y.js";import"./index-CY8VLdQ2.js";import"./index-CwAC_HzQ.js";import"./index-BXc7-dA2.js";import"./IconButton-C5Z6Iwld.js";import"./ButtonBase-DoXjLN1v.js";import"./useTimeout-DZuqKdld.js";import"./TransitionGroupContext-TpA76NWh.js";import"./useForkRef-DRGlE2H1.js";import"./useEventCallback-BRz9cIOj.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-TGz2B6c2.js";import"./Tooltip-pZ3UPOiC.js";import"./useSlot-DluasTt1.js";import"./mergeSlotProps-XIpxx79H.js";import"./useControlled-Cycg5H0R.js";import"./getReactElementRef-DZWBURwe.js";import"./Portal-DGkKN7kN.js";import"./utils-cVqIgSov.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-DcORjga3.js";import"./Button-w4lN1K1W.js";import"./index-CWc4Dg8c.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Bi4QIm5M.js";import"./index-CjP0As-_.js";import"./Alert-C5pnuD12.js";import"./createSvgIcon-DuQBhNCY.js";import"./Close-CLSgsGlR.js";import"./AlertTitle-B4czaQGC.js";import"./Dialog-CNumozwK.js";import"./DialogContext-Py3Nc-FA.js";import"./Modal-DDp94so4.js";import"./getActiveElement-CvEHRBc8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-D0HPDMIF.js";import"./Fade-BG_jMIIq.js";import"./DialogTitle-D7Hd-4aa.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./DialogActions-BXeZ2NXW.js";import"./DialogContent-BdIo49Pz.js";import"./DialogContentText-CB5tMGkk.js";import"./index-MVgG_W0q.js";import"./index-CIJhHIsx.js";import"./LinearProgress-Dejsfcgd.js";const zp={title:"Components/Spaces/Spaces",component:m,tags:["autodocs"]},l=new y,t=({spaceId:r})=>{const s=S(r)?.find(c=>c.configurationId===r);return p.jsx("div",{children:p.jsx("span",{id:`space-for-${r}`,children:s?`Space ${s?.configurationId} is in provider`:`Space ${r} is not in provider`})})},u=({children:r})=>{const{loading:a}=h();return a?p.jsx("span",{children:"loading..."}):p.jsx("div",{children:r})},i={render:r=>p.jsx(d,{client:l,children:p.jsx(m,{...r,children:p.jsx(u,{children:p.jsxs(n,{spacing:2,children:[p.jsxs(e,{children:[p.jsx(o,{children:"Space 1 was passed in the props."}),p.jsx(t,{spaceId:"1"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 2 was fetched from the api via the spaceId passed in the props."}),p.jsx(t,{spaceId:"2"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 3 was not returned."}),p.jsx(t,{spaceId:"3"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 11 was fetched from the api via the payerId passed in the props."}),p.jsx(t,{spaceId:"11"})]})]})})})}),args:{spaces:[{id:"1",configurationId:"1",type:"space",name:"Space 1"}],spaceIds:["2"],payerIds:["a"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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

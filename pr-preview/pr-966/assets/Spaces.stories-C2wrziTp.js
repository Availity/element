import{j as p}from"./iframe-DyHeT_5q.js";import{P as e}from"./index-DhrVei1g.js";import{T as o}from"./index-CevLvXbS.js";import{S as n}from"./index-qewlvbN7.js";import{Q as d}from"./suspense-D-jUA3Ph.js";import{S as m,u as h,a as S}from"./Spaces-Bj7y2J5L.js";import{Q as y}from"./queryClient-ClSsUTsh.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-B-fczD7D.js";import"./useTheme-D1vd7knm.js";import"./styled-Cet-vI6o.js";import"./memoTheme-Dnt2HRvC.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Typography-oKlEE0mt.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-CnuGyfXC.js";import"./Grid-DbuDv3C7.js";import"./isMuiElement-D982bV0K.js";import"./styled-BJ75IswZ.js";import"./Stack-Dc_V6M9Q.js";import"./Container-xwG6gPBp.js";import"./Img-DwzL4Bhb.js";import"./toPropertyKey-DCwh5dYN.js";import"./index-BxsuzyxT.js";import"./index-CjGcYQqX.js";import"./___vite-browser-external_commonjs-proxy-CJ7A2lSr.js";import"./index-CY8VLdQ2.js";import"./index-BqJHnqRK.js";import"./index-Dt-aR_ii.js";import"./IconButton-CMXTykzE.js";import"./ButtonBase-bTp5jAxp.js";import"./useTimeout-IiCYoRGw.js";import"./TransitionGroupContext-CHrxNh6U.js";import"./useForkRef-BMjc2BkJ.js";import"./useEventCallback-BjsNc7TO.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-Do18LOcg.js";import"./Tooltip-Dc26Ns7d.js";import"./useSlot-B6gUFe8V.js";import"./mergeSlotProps-C-PbtIAS.js";import"./useControlled-C4mubeow.js";import"./getReactElementRef-Ccp5kOJx.js";import"./Portal-CdmX6u-j.js";import"./utils-DwlMNNjj.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-CII2xttG.js";import"./Button-dzKcbPLY.js";import"./index-BWblzynr.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-DTdM0dj6.js";import"./index-C0FsHjmB.js";import"./Alert-CcA-YqMx.js";import"./createSvgIcon-C12TXkzE.js";import"./Close-BCjclyK9.js";import"./AlertTitle-DnLF75Gd.js";import"./Dialog-BRi0u6DX.js";import"./DialogContext-DuYkRHe2.js";import"./Modal-D4uXPdH7.js";import"./getActiveElement-CvEHRBc8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-CcTKlqVD.js";import"./Fade-D0cDXVDS.js";import"./DialogTitle-lTfRBUbD.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./DialogActions-Cr2x0NQW.js";import"./DialogContent-aj_C77vf.js";import"./DialogContentText-CM4CRY-9.js";import"./index-MVgG_W0q.js";import"./index-43F3uE93.js";import"./LinearProgress-B2bN2d-Q.js";const zp={title:"Components/Spaces/Spaces",component:m,tags:["autodocs"]},l=new y,t=({spaceId:r})=>{const s=S(r)?.find(c=>c.configurationId===r);return p.jsx("div",{children:p.jsx("span",{id:`space-for-${r}`,children:s?`Space ${s?.configurationId} is in provider`:`Space ${r} is not in provider`})})},u=({children:r})=>{const{loading:a}=h();return a?p.jsx("span",{children:"loading..."}):p.jsx("div",{children:r})},i={render:r=>p.jsx(d,{client:l,children:p.jsx(m,{...r,children:p.jsx(u,{children:p.jsxs(n,{spacing:2,children:[p.jsxs(e,{children:[p.jsx(o,{children:"Space 1 was passed in the props."}),p.jsx(t,{spaceId:"1"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 2 was fetched from the api via the spaceId passed in the props."}),p.jsx(t,{spaceId:"2"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 3 was not returned."}),p.jsx(t,{spaceId:"3"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 11 was fetched from the api via the payerId passed in the props."}),p.jsx(t,{spaceId:"11"})]})]})})})}),args:{spaces:[{id:"1",configurationId:"1",type:"space",name:"Space 1"}],spaceIds:["2"],payerIds:["a"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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

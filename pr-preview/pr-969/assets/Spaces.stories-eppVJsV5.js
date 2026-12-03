import{j as p}from"./iframe-_h4UCIgr.js";import{P as e}from"./index-DwFE963i.js";import{T as o}from"./index-DEiZajU4.js";import{S as n}from"./index-ByWVzfB6.js";import{Q as d}from"./suspense-BnWWugJL.js";import{S as m,u as h,a as S}from"./Spaces-B3FmcNqF.js";import{Q as y}from"./queryClient-iPqkZQYk.js";import"./preload-helper-PPVm8Dsz.js";import"./Paper-Cgz6UfOU.js";import"./useTheme-CBpG4Gx9.js";import"./styled-DZbfOPv9.js";import"./memoTheme-BD6Yn4VQ.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./Typography-Bahmrjwa.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Box-CxCfH9qQ.js";import"./Grid-CDmw0e0k.js";import"./isMuiElement-BQmmrQBM.js";import"./styled-DQCR9wc6.js";import"./Stack-BtGw86or.js";import"./Container-Dfv_4Z8E.js";import"./Img-DA5pVz8x.js";import"./toPropertyKey-DCwh5dYN.js";import"./index-BbZgZWaL.js";import"./index-D6XejrLB.js";import"./___vite-browser-external_commonjs-proxy-DRewTnjg.js";import"./index-CY8VLdQ2.js";import"./index-CApXA4Ig.js";import"./index-D-yUpN2g.js";import"./IconButton-Dw_BmK3O.js";import"./ButtonBase-DL3Kve9w.js";import"./useTimeout-BdgxDSP8.js";import"./TransitionGroupContext-DlfeGn8z.js";import"./useForkRef-2QeDU_dE.js";import"./useEventCallback-CU7DVWsw.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-Dv7A-qUx.js";import"./Tooltip-C7-F6_H2.js";import"./useSlot-D9D4tPR_.js";import"./mergeSlotProps-tY6kx6fR.js";import"./useControlled-CcrEast9.js";import"./getReactElementRef-DK_0n32d.js";import"./Portal-qbAv1iFA.js";import"./utils-DZI2lf7B.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-B2rNVdN1.js";import"./Button-DCmWI0DZ.js";import"./index-Bgy1MwaD.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Dk_gpPxC.js";import"./index-B6A3LTKl.js";import"./Alert-BwuXIK5L.js";import"./createSvgIcon-CwizsPk9.js";import"./Close-Ct-vCxPV.js";import"./AlertTitle-Cv7x5r4A.js";import"./Dialog-DQoROYbo.js";import"./DialogContext-xa-n7dPW.js";import"./Modal-JOn6X412.js";import"./getActiveElement-CvEHRBc8.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-1W2d4H_3.js";import"./Fade-Q9408SFh.js";import"./DialogTitle-lJdDvI5e.js";import"./dialogTitleClasses-B4u1Q5-u.js";import"./DialogActions-Br8e3F5f.js";import"./DialogContent-MGiva1iK.js";import"./DialogContentText-B5i_JyGJ.js";import"./index-MVgG_W0q.js";import"./index-DsN618R1.js";import"./LinearProgress-gL7sNTOP.js";const zp={title:"Components/Spaces/Spaces",component:m,tags:["autodocs"]},l=new y,t=({spaceId:r})=>{const s=S(r)?.find(c=>c.configurationId===r);return p.jsx("div",{children:p.jsx("span",{id:`space-for-${r}`,children:s?`Space ${s?.configurationId} is in provider`:`Space ${r} is not in provider`})})},u=({children:r})=>{const{loading:a}=h();return a?p.jsx("span",{children:"loading..."}):p.jsx("div",{children:r})},i={render:r=>p.jsx(d,{client:l,children:p.jsx(m,{...r,children:p.jsx(u,{children:p.jsxs(n,{spacing:2,children:[p.jsxs(e,{children:[p.jsx(o,{children:"Space 1 was passed in the props."}),p.jsx(t,{spaceId:"1"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 2 was fetched from the api via the spaceId passed in the props."}),p.jsx(t,{spaceId:"2"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 3 was not returned."}),p.jsx(t,{spaceId:"3"})]}),p.jsxs(e,{children:[p.jsx(o,{children:"Space 11 was fetched from the api via the payerId passed in the props."}),p.jsx(t,{spaceId:"11"})]})]})})})}),args:{spaces:[{id:"1",configurationId:"1",type:"space",name:"Space 1"}],spaceIds:["2"],payerIds:["a"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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

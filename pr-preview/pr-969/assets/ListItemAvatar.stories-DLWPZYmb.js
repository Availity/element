import{j as t}from"./iframe-_h4UCIgr.js";import{I as m}from"./index-D-yUpN2g.js";import{A as n}from"./index-BB0YvpAA.js";import{U as o,h as p}from"./index-Bgy1MwaD.js";import{G as a}from"./index-ByWVzfB6.js";import{T as d}from"./index-DEiZajU4.js";import{L as s}from"./ListItemAvatar-B85pGlUM.js";import{L as c,a as l}from"./ListItemText-CZqN5bDK.js";import{L as u}from"./ListItem-BPKc-NEb.js";import{L}from"./ListItemButton-Dsfk2O13.js";import"./preload-helper-PPVm8Dsz.js";import"./IconButton-Dw_BmK3O.js";import"./memoTheme-BD6Yn4VQ.js";import"./styled-DZbfOPv9.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./ButtonBase-DL3Kve9w.js";import"./useTimeout-BdgxDSP8.js";import"./TransitionGroupContext-DlfeGn8z.js";import"./useForkRef-2QeDU_dE.js";import"./useEventCallback-CU7DVWsw.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-Dv7A-qUx.js";import"./Tooltip-C7-F6_H2.js";import"./useTheme-CBpG4Gx9.js";import"./useSlot-D9D4tPR_.js";import"./mergeSlotProps-tY6kx6fR.js";import"./useControlled-CcrEast9.js";import"./getReactElementRef-DK_0n32d.js";import"./Portal-qbAv1iFA.js";import"./utils-DZI2lf7B.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-B2rNVdN1.js";import"./Button-DCmWI0DZ.js";import"./index-BbZgZWaL.js";import"./index-D6XejrLB.js";import"./___vite-browser-external_commonjs-proxy-DRewTnjg.js";import"./index-CY8VLdQ2.js";import"./Avatar-OmCgPbrG.js";import"./createSvgIcon-CwizsPk9.js";import"./SvgIcon-Dk_gpPxC.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Box-CxCfH9qQ.js";import"./Grid-CDmw0e0k.js";import"./isMuiElement-BQmmrQBM.js";import"./styled-DQCR9wc6.js";import"./Stack-BtGw86or.js";import"./Container-Dfv_4Z8E.js";import"./Typography-Bahmrjwa.js";import"./List-BSIjM6yE.js";import"./ListItemText-CJq9OMVs.js";import"./listItemTextClasses-D_J2aVaO.js";import"./ListItem-BGuzf1K0.js";import"./ListItemButton-DVrrtLCS.js";const It={title:"Components/List/ListItemAvatar",component:s,tags:["autodocs"],argTypes:{children:{control:!1}}},e={render:r=>t.jsx(s,{...r,children:t.jsx(n,{size:"m",children:t.jsx(o,{})})})},i={render:()=>t.jsxs(a,{container:!0,spacing:8,children:[t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-default-spacing-header",children:"Default Spacing"}),t.jsx(c,{"aria-labelledby":"users-default-spacing-header",children:[0,1,2,3].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]}),t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-dense-spacing-header",children:"Dense Spacing"}),t.jsx(c,{dense:!0,"aria-labelledby":"users-dense-spacing-header",children:[4,5,6,7].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]})]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: (args: ListItemAvatarProps) => <ListItemAvatar {...args}>
      <Avatar size="m">
        <UserIcon />
      </Avatar>
    </ListItemAvatar>
}`,...e.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Grid container spacing={8}>
      <Grid size={{
      xs: 12,
      sm: 6
    }}>
        <Typography variant="h6" component="div" id="users-default-spacing-header">
          Default Spacing
        </Typography>
        <List aria-labelledby="users-default-spacing-header">
          {[0, 1, 2, 3].map(value => <ListItem key={value} disablePadding secondaryAction={<IconButton title="message">
                  <MailIcon />
                </IconButton>}>
              <ListItemButton>
                <ListItemAvatar>
                  <Avatar size="m">
                    <UserIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary="List item" secondary="Secondary" />
              </ListItemButton>
            </ListItem>)}
        </List>
      </Grid>
      <Grid size={{
      xs: 12,
      sm: 6
    }}>
        <Typography variant="h6" component="div" id="users-dense-spacing-header">
          Dense Spacing
        </Typography>
        <List dense aria-labelledby="users-dense-spacing-header">
          {[4, 5, 6, 7].map(value => <ListItem key={value} disablePadding secondaryAction={<IconButton title="message">
                  <MailIcon />
                </IconButton>}>
              <ListItemButton>
                <ListItemAvatar>
                  <Avatar size="m">
                    <UserIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary="List item" secondary="Secondary" />
              </ListItemButton>
            </ListItem>)}
        </List>
      </Grid>
    </Grid>
}`,...i.parameters?.docs?.source}}};const gt=["_ListItemAvatar","_UserList"];export{e as _ListItemAvatar,i as _UserList,gt as __namedExportsOrder,It as default};

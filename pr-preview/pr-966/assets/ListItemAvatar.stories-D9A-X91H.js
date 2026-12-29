import{j as t}from"./iframe-BIOp2dsK.js";import{I as m}from"./index-BXc7-dA2.js";import{A as n}from"./index-gQel-AQ-.js";import{U as o,h as p}from"./index-CWc4Dg8c.js";import{G as a}from"./index-CB8Tq9H5.js";import{T as d}from"./index-DC_NQxqk.js";import{L as s}from"./ListItemAvatar-awKVPskS.js";import{L as c,a as l}from"./ListItemText-BSFt6R8W.js";import{L as u}from"./ListItem-LAI43Ad_.js";import{L}from"./ListItemButton-CGvD3g_d.js";import"./preload-helper-PPVm8Dsz.js";import"./IconButton-C5Z6Iwld.js";import"./memoTheme-CIUgEW7X.js";import"./styled-bIfWbF-p.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./ButtonBase-DoXjLN1v.js";import"./useTimeout-DZuqKdld.js";import"./TransitionGroupContext-TpA76NWh.js";import"./useForkRef-DRGlE2H1.js";import"./useEventCallback-BRz9cIOj.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-TGz2B6c2.js";import"./Tooltip-pZ3UPOiC.js";import"./useTheme-aLpOF3G1.js";import"./useSlot-DluasTt1.js";import"./mergeSlotProps-XIpxx79H.js";import"./useControlled-Cycg5H0R.js";import"./getReactElementRef-DZWBURwe.js";import"./Portal-DGkKN7kN.js";import"./utils-cVqIgSov.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-DcORjga3.js";import"./Button-w4lN1K1W.js";import"./index-BmODjGJw.js";import"./index-KakESUTr.js";import"./___vite-browser-external_commonjs-proxy-5dlLOo1y.js";import"./index-CY8VLdQ2.js";import"./Avatar-Bj1rrfe4.js";import"./createSvgIcon-DuQBhNCY.js";import"./SvgIcon-Bi4QIm5M.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Box-DeNope5w.js";import"./Grid-wlyrueWT.js";import"./isMuiElement-B1dJuP25.js";import"./styled-BctHn2Gd.js";import"./Stack-yBBiVX6L.js";import"./Container-CsR7zARQ.js";import"./Typography-VWOwYhPD.js";import"./List-9lShcC5d.js";import"./ListItemText-BJARYA8L.js";import"./listItemTextClasses-D_J2aVaO.js";import"./ListItem-VMuC-t4i.js";import"./ListItemButton-Dw0Zhl_t.js";const It={title:"Components/List/ListItemAvatar",component:s,tags:["autodocs"],argTypes:{children:{control:!1}}},e={render:r=>t.jsx(s,{...r,children:t.jsx(n,{size:"m",children:t.jsx(o,{})})})},i={render:()=>t.jsxs(a,{container:!0,spacing:8,children:[t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-default-spacing-header",children:"Default Spacing"}),t.jsx(c,{"aria-labelledby":"users-default-spacing-header",children:[0,1,2,3].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]}),t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-dense-spacing-header",children:"Dense Spacing"}),t.jsx(c,{dense:!0,"aria-labelledby":"users-dense-spacing-header",children:[4,5,6,7].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]})]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
